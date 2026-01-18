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
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebase';

// Search users by goal category (optional filter)
export async function searchUsers(goalCategory, currentUserId) {
  try {
    // Get all active users except current user
    const usersQuery = query(collection(db, 'users'));
    const usersSnapshot = await getDocs(usersQuery);
    
    let users = [];
    for (const userDoc of usersSnapshot.docs) {
      if (userDoc.id !== currentUserId) {
        const userData = userDoc.data();
        
        // If category filter is specified and not 'all', check user's goals
        if (goalCategory && goalCategory !== 'all') {
          const goalsQuery = query(
            collection(db, 'goals'),
            where('userId', '==', userDoc.id),
            where('category', '==', goalCategory),
            where('status', '==', 'active')
          );
          const goalsSnapshot = await getDocs(goalsQuery);
          
          if (!goalsSnapshot.empty) {
            users.push({
              id: userDoc.id,
              ...userData
            });
          }
        } else {
          // No filter, include all users
          users.push({
            id: userDoc.id,
            ...userData
          });
        }
      }
    }

    return users;
  } catch (error) {
    console.error('Error searching users:', error);
    throw error;
  }
}

// Send pair request
export async function sendPairRequest(fromUserId, toUserId, fromUserGoalCategory = null, toUserGoalCategory = null) {
  try {
    const requestRef = await addDoc(collection(db, 'pairRequests'), {
      fromUserId,
      toUserId,
      fromUserGoalCategory,
      toUserGoalCategory,
      status: 'pending',
      createdAt: serverTimestamp()
    });
    return requestRef.id;
  } catch (error) {
    console.error('Error sending pair request:', error);
    throw error;
  }
}

// Get pending requests for a user
export async function getPendingRequests(userId) {
  try {
    const q = query(
      collection(db, 'pairRequests'),
      where('toUserId', '==', userId),
      where('status', '==', 'pending'),
      orderBy('createdAt', 'desc')
    );

    const snapshot = await getDocs(q);
    const requests = [];

    for (const requestDoc of snapshot.docs) {
      const requestData = requestDoc.data();
      const fromUserDoc = await getDoc(doc(db, 'users', requestData.fromUserId));
      
      requests.push({
        id: requestDoc.id,
        ...requestData,
        fromUser: fromUserDoc.exists() ? fromUserDoc.data() : null
      });
    }

    return requests;
  } catch (error) {
    console.error('Error getting pending requests:', error);
    throw error;
  }
}

// Accept pair request
export async function acceptPairRequest(requestId, request) {
  try {
    // Create pair with individual goal categories for each user
    const pairRef = await addDoc(collection(db, 'pairs'), {
      userIds: [request.fromUserId, request.toUserId],
      userGoals: {
        [request.fromUserId]: request.fromUserGoalCategory || 'other',
        [request.toUserId]: request.toUserGoalCategory || 'other'
      },
      matchType: 'manual',
      status: 'active',
      createdAt: serverTimestamp()
    });

    // Update request status
    await updateDoc(doc(db, 'pairRequests', requestId), {
      status: 'accepted',
      pairId: pairRef.id
    });

    return pairRef.id;
  } catch (error) {
    console.error('Error accepting pair request:', error);
    throw error;
  }
}

// Reject pair request
export async function rejectPairRequest(requestId) {
  try {
    await updateDoc(doc(db, 'pairRequests', requestId), {
      status: 'rejected'
    });
  } catch (error) {
    console.error('Error rejecting pair request:', error);
    throw error;
  }
}

// Join auto-matching queue
export async function joinMatchingQueue(userId, goalCategory, matchAnyone = false) {
  try {
    // Check if user is already in queue
    const q = query(
      collection(db, 'matchingQueue'),
      where('userId', '==', userId),
      where('status', '==', 'waiting')
    );
    const existing = await getDocs(q);

    if (!existing.empty) {
      return existing.docs[0].id;
    }

    // Add to queue
    const queueRef = await addDoc(collection(db, 'matchingQueue'), {
      userId,
      goalCategory,
      matchAnyone, // Allow matching with any category
      status: 'waiting',
      createdAt: serverTimestamp()
    });

    // Try to find a match
    await findMatch(userId, goalCategory, matchAnyone);

    return queueRef.id;
  } catch (error) {
    console.error('Error joining matching queue:', error);
    throw error;
  }
}

// Find match in queue
async function findMatch(userId, goalCategory, matchAnyone = false) {
  try {
    let q;
    
    if (matchAnyone) {
      // Match with anyone regardless of category
      q = query(
        collection(db, 'matchingQueue'),
        where('status', '==', 'waiting'),
        orderBy('createdAt', 'asc'),
        limit(10) // Get more to find someone other than self
      );
    } else {
      // Match with same category
      q = query(
        collection(db, 'matchingQueue'),
        where('goalCategory', '==', goalCategory),
        where('status', '==', 'waiting'),
        orderBy('createdAt', 'asc'),
        limit(10)
      );
    }

    const snapshot = await getDocs(q);
    const waitingUsers = snapshot.docs.filter(doc => doc.data().userId !== userId);

    if (waitingUsers.length > 0) {
      const matchedUser = waitingUsers[0];
      const matchedUserId = matchedUser.data().userId;
      const matchedUserGoal = matchedUser.data().goalCategory;

      // Create pair with individual goals
      const pairRef = await addDoc(collection(db, 'pairs'), {
        userIds: [userId, matchedUserId],
        userGoals: {
          [userId]: goalCategory,
          [matchedUserId]: matchedUserGoal
        },
        matchType: 'auto',
        status: 'active',
        createdAt: serverTimestamp()
      });

      // Update queue entries
      const userQueue = snapshot.docs.find(doc => doc.data().userId === userId);
      if (userQueue) {
        await updateDoc(doc(db, 'matchingQueue', userQueue.id), {
          status: 'matched',
          pairId: pairRef.id
        });
      }
      await updateDoc(doc(db, 'matchingQueue', matchedUser.id), {
        status: 'matched',
        pairId: pairRef.id
      });

      return pairRef.id;
    }

    return null;
  } catch (error) {
    console.error('Error finding match:', error);
    throw error;
  }
}

// Leave matching queue
export async function leaveMatchingQueue(userId) {
  try {
    const q = query(
      collection(db, 'matchingQueue'),
      where('userId', '==', userId),
      where('status', '==', 'waiting')
    );

    const snapshot = await getDocs(q);
    for (const queueDoc of snapshot.docs) {
      await deleteDoc(doc(db, 'matchingQueue', queueDoc.id));
    }
  } catch (error) {
    console.error('Error leaving matching queue:', error);
    throw error;
  }
}

// Get user's pairs
export async function getUserPairs(userId) {
  try {
    const q = query(
      collection(db, 'pairs'),
      where('userIds', 'array-contains', userId),
      where('status', '==', 'active')
    );

    const snapshot = await getDocs(q);
    const pairs = [];

    for (const pairDoc of snapshot.docs) {
      const pairData = pairDoc.data();
      const partnerId = pairData.userIds.find(id => id !== userId);
      const partnerDoc = await getDoc(doc(db, 'users', partnerId));

      pairs.push({
        id: pairDoc.id,
        ...pairData,
        partner: partnerDoc.exists() ? partnerDoc.data() : null
      });
    }

    return pairs;
  } catch (error) {
    console.error('Error getting user pairs:', error);
    throw error;
  }
}

// End pair
export async function endPair(pairId) {
  try {
    await updateDoc(doc(db, 'pairs', pairId), {
      status: 'ended',
      endedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error ending pair:', error);
    throw error;
  }
}
