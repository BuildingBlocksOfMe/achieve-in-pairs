import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

// Create a report (pairId is optional - can be null for solo reports)
export async function createReport(pairId, userId, content, achieved) {
  try {
    const reportData = {
      userId,
      content,
      achieved,
      reportDate: Timestamp.now(),
      createdAt: serverTimestamp()
    };
    
    // Only add pairId if it exists (for pair reports)
    if (pairId) {
      reportData.pairId = pairId;
    }
    
    const reportRef = await addDoc(collection(db, 'reports'), reportData);
    return reportRef.id;
  } catch (error) {
    console.error('Error creating report:', error);
    throw error;
  }
}

// Update a report
export async function updateReport(reportId, content, achieved) {
  try {
    await updateDoc(doc(db, 'reports', reportId), {
      content,
      achieved,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating report:', error);
    throw error;
  }
}

// Delete a report
export async function deleteReport(reportId) {
  try {
    await deleteDoc(doc(db, 'reports', reportId));
  } catch (error) {
    console.error('Error deleting report:', error);
    throw error;
  }
}

// Get reports for a pair
export async function getPairReports(pairId, limitCount = 50) {
  try {
    const q = query(
      collection(db, 'reports'),
      where('pairId', '==', pairId),
      orderBy('reportDate', 'desc'),
      limit(limitCount)
    );

    const snapshot = await getDocs(q);
    const reports = [];

    for (const reportDoc of snapshot.docs) {
      const reportData = reportDoc.data();
      const userDoc = await getDoc(doc(db, 'users', reportData.userId));
      
      reports.push({
        id: reportDoc.id,
        ...reportData,
        user: userDoc.exists() ? userDoc.data() : null
      });
    }

    return reports;
  } catch (error) {
    console.error('Error getting pair reports:', error);
    throw error;
  }
}

// Get user's reports
export async function getUserReports(userId, limitCount = 50) {
  try {
    const q = query(
      collection(db, 'reports'),
      where('userId', '==', userId),
      orderBy('reportDate', 'desc'),
      limit(limitCount)
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting user reports:', error);
    throw error;
  }
}

// Get today's report for a user (optionally filtered by pairId)
export async function getTodayReport(userId, pairId = null) {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let q;
    if (pairId) {
      q = query(
        collection(db, 'reports'),
        where('userId', '==', userId),
        where('pairId', '==', pairId),
        where('reportDate', '>=', Timestamp.fromDate(today)),
        limit(1)
      );
    } else {
      // Get solo report (no pairId)
      q = query(
        collection(db, 'reports'),
        where('userId', '==', userId),
        where('reportDate', '>=', Timestamp.fromDate(today)),
        limit(1)
      );
    }

    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      // If pairId is null, find report without pairId
      if (pairId === null) {
        const soloReport = snapshot.docs.find(doc => !doc.data().pairId);
        if (soloReport) {
          return {
            id: soloReport.id,
            ...soloReport.data()
          };
        }
      } else {
        return {
          id: snapshot.docs[0].id,
          ...snapshot.docs[0].data()
        };
      }
    }
    return null;
  } catch (error) {
    console.error('Error getting today report:', error);
    throw error;
  }
}

// Add comment to a report
export async function addComment(reportId, userId, content) {
  try {
    const commentRef = await addDoc(collection(db, 'comments'), {
      reportId,
      userId,
      content,
      createdAt: serverTimestamp()
    });
    return commentRef.id;
  } catch (error) {
    console.error('Error adding comment:', error);
    throw error;
  }
}

// Get comments for a report
export async function getReportComments(reportId) {
  try {
    const q = query(
      collection(db, 'comments'),
      where('reportId', '==', reportId),
      orderBy('createdAt', 'asc')
    );

    const snapshot = await getDocs(q);
    const comments = [];

    for (const commentDoc of snapshot.docs) {
      const commentData = commentDoc.data();
      const userDoc = await getDoc(doc(db, 'users', commentData.userId));
      
      comments.push({
        id: commentDoc.id,
        ...commentData,
        user: userDoc.exists() ? userDoc.data() : null
      });
    }

    return comments;
  } catch (error) {
    console.error('Error getting comments:', error);
    throw error;
  }
}

// Delete a comment
export async function deleteComment(commentId) {
  try {
    await deleteDoc(doc(db, 'comments', commentId));
  } catch (error) {
    console.error('Error deleting comment:', error);
    throw error;
  }
}
