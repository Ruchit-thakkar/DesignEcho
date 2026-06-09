import User from '../features/auth/models/User.js';
import TokenTransaction from '../features/auth/models/TokenTransaction.js';

export const runTokenRefresh = async () => {
  console.log('[Token Refresh Service] Running scheduled token refresh check...');
  try {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    
    // Find users who haven't been refreshed in the last 7 days
    const usersToRefresh = await User.find({
      $or: [
        { lastTokenRefreshAt: { $lte: sevenDaysAgo } },
        { lastTokenRefreshAt: { $exists: false } }
      ]
    });

    if (usersToRefresh.length === 0) {
      console.log('[Token Refresh Service] No users require token refresh at this time.');
      return;
    }

    console.log(`[Token Refresh Service] Found ${usersToRefresh.length} users to refresh.`);

    for (const user of usersToRefresh) {
      const oldBalance = user.tokenBalance || 0;
      
      // Update refresh date first to avoid infinite loops if save fails
      user.lastTokenRefreshAt = new Date();
      
      if (oldBalance < 9) {
        const addedTokens = 9 - oldBalance;
        user.tokenBalance = 9;
        await user.save();

        // Log transaction for audit purposes
        await TokenTransaction.create({
          userId: user._id,
          actionType: 'weekly_refresh',
          tokensUsed: addedTokens,
          remainingTokens: 9
        });
        
        console.log(`[Token Refresh Service] Refreshed tokens for user: ${user.email} (Added ${addedTokens} tokens).`);
      } else {
        // Already at max tokens, just update refresh timestamp
        await user.save();
        console.log(`[Token Refresh Service] Updated refresh timestamp for user: ${user.email} (Already at max tokens).`);
      }
    }
  } catch (error) {
    console.error('[Token Refresh Service] Error running token refresh:', error);
  }
};

export const initTokenRefreshScheduler = () => {
  // Run on startup
  runTokenRefresh();

  // Run every 1 hour (3,600,000 milliseconds)
  const ONE_HOUR = 60 * 60 * 1000;
  setInterval(runTokenRefresh, ONE_HOUR);
  console.log('[Token Refresh Scheduler] Initialized background worker.');
};
