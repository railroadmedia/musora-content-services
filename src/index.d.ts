/*** This file was generated automatically. To recreate, please run `npm run build-index`. ***/

import {
	buildShareUrl,
	createAudioChunkUploader,
	deleteLessonRecordings,
	deleteRecording,
	formatDurationMs,
	getCombinedAudioUrl,
	getDailyFeedback,
	getDownloadUrl,
	getExtensionForMimeType,
	getFeedbackStatus,
	getLessonFeedback,
	getMimeTypeForExtension,
	getMyRecordings,
	getRecordedContentIds,
	getRecordingIndicators,
	getRecordingTimeline,
	getSharedCombinedAudioUrl,
	getSharedRecording,
	getSupportedFormats,
	getWeeklyFeedback,
	isFormatSupported,
	listRecordings,
	logSeekEvent,
	renameRecording,
	requestFeedback,
	restoreRecordings,
	shareRecording,
	startSession,
	stopSession,
	stopSessionOnPageExit,
	trackAudioRecordingSession,
	unshareRecording
} from './services/audioRecording/audioRecording.ts';

import {
	fetchAudioSettings,
	updateAudioSettings
} from './services/audioRecording/audioSettings.ts';

import {
	getRecordingPlaybackUrl
} from './services/audioRecording/playbackUrl.ts';

import {
	estimateClockOffset,
	monotonicNow
} from './services/audioRecording/recordingClock.ts';

import {
	logRateChangeEvent,
	logResumeEvent
} from './services/audioRecording/recordingEvents.ts';

import {
	downsamplePeaks,
	getWaveformPeaks
} from './services/audioRecording/waveformPeaks.ts';

import {
	registerAwardCallback,
	registerProgressCallback
} from './services/awards/award-callbacks.js';

import {
	getAwardStatistics,
	getAwardsUnlockedByCompleting,
	getBadgeFields,
	getCompletedAwards,
	getCompletedAwardsByUser,
	getContentAwards,
	getContentAwardsByIds,
	getInProgressAwards,
	resetAllAwards
} from './services/awards/award-query.js';

import {
	getMCSVersion,
	globalConfig,
	initializeEnvVar,
	initializeService,
	setSessionUserData,
	updateSessionConfig
} from './services/config.js';

import {
	fetchArtistBySlug,
	fetchArtistLessons,
	fetchArtists
} from './services/content/artist.ts';

import {
	fetchLearningPathCount,
	fetchSongAndLessonCounts
} from './services/content/counts.ts';

import {
	fetchGenreBySlug,
	fetchGenreLessons,
	fetchGenres
} from './services/content/genre.ts';

import {
	fetchInstructorBySlug,
	fetchInstructorLessons,
	fetchInstructors
} from './services/content/instructor.ts';

import {
	enrollUserInGuidedCourse,
	fetchEnrollmentPageMetadata,
	guidedCourses,
	unEnrollUserInGuidedCourse
} from './services/content-org/guided-courses.ts';

import {
	addItemToPlaylist,
	createPlaylist,
	deleteItemsFromPlaylist,
	deletePlaylist,
	duplicatePlaylist,
	fetchPlaylist,
	fetchPlaylistItems,
	fetchUserPlaylists,
	likePlaylist,
	reportPlaylist,
	restoreItemFromPlaylist,
	togglePlaylistPrivate,
	undeletePlaylist,
	unlikePlaylist,
	updatePlaylist
} from './services/content-org/playlists.js';

import {
	filterCoursesInCourseCollections,
	getContentRows,
	getLegacyMethods,
	getLessonContentRows,
	getNewAndUpcoming,
	getOwnedContent,
	getRecent,
	getScheduleContentRows,
	getTabResults
} from './services/content.js';

import {
	addContextToContent,
	addContextToLearningPaths,
	getNavigateToForPlaylists
} from './services/contentAggregator.js';

import {
	isContentLiked,
	isContentLikedByIds,
	likeContent,
	unlikeContent
} from './services/contentLikes.js';

import {
	contentStatusCompleted,
	contentStatusCompletedMany,
	contentStatusReset,
	contentStatusStarted,
	extractFromRecordId,
	flushWatchSession,
	generateRecordId,
	getAllCompleted,
	getAllCompletedByIds,
	getAllStarted,
	getAllStartedOrCompleted,
	getIdsWhereLastAccessedFromMethod,
	getLastInteractedOf,
	getNavigateTo,
	getNavigateToForMethod,
	getProgressDataByIds,
	getProgressDataByRecordIds,
	getProgressState,
	getProgressStateByIds,
	getProgressStateByRecordIds,
	getResumeTimeSecondsByIds,
	getResumeTimeSecondsByRecordIds,
	getStartedOrCompletedProgressOnly,
	getWatchedMethodLessonCount,
	recordWatchSession
} from './services/contentProgress.js';

import {
	clearAllCachedData,
	verifyLocalDataContext
} from './services/dataContext.js';

import {
	convertToTimeZone,
	getMonday,
	getTimeRemainingUntilLocal,
	getToday,
	getWeekNumber,
	isNextDay,
	isSameDate,
	toDayjs,
	toLocalDay
} from './services/dateUtils.js';

import {
	getEndScreen
} from './services/endScreen/endScreen.ts';

import {
	featureFlags
} from './services/feature-flags/index.ts';

import {
	createForumCategory,
	deleteForumCategory,
	fetchForumCategories,
	updateForumCategory
} from './services/forums/categories.ts';

import {
	getActiveDiscussions
} from './services/forums/forums.ts';

import {
	createPost,
	deletePost,
	fetchCommunityGuidelines,
	fetchPost,
	fetchPosts,
	jumpToPost,
	likePost,
	search,
	unlikePost,
	updatePost,
	whoLikedPost
} from './services/forums/posts.ts';

import {
	createThread,
	deleteThread,
	fetchFollowedThreads,
	fetchLatestThreads,
	fetchThread,
	fetchThreads,
	followThread,
	lockThread,
	markThreadAsRead,
	pinThread,
	unfollowThread,
	unlockThread,
	unpinThread,
	updateThread
} from './services/forums/threads.ts';

import {
	fetchCertificate
} from './services/gamification/awards.ts';

import {
	applyCloudflareWrapper,
	applySanityTransformations,
	buildImageSRC
} from './services/imageSRCBuilder.js';

import {
	extractSanityUrl,
	isBucketUrl,
	verifyImageSRC
} from './services/imageSRCVerify.js';

import {
	fetchMarketingAll,
	fetchMarketingFaqs,
	fetchMarketingPracticeGoals,
	fetchMarketingStats,
	fetchMarketingTestimonials,
	fetchPreboardingSongs
} from './services/marketing/marketing.ts';

import {
	claimPromotionalCampaign,
	dismissPromotionalCampaign,
	fetchAvailablePromotionalCampaigns,
	fetchPromotionalCampaigns,
	fetchUserCampaignStates,
	resolveCampaignPlaceholders
} from './services/marketing/promotions.ts';

import {
	acceptInvite,
	createAccount,
	createInvites,
	fetchInvite,
	fetchUsersMultiAccountDetails,
	removeUserFromActiveMultiUserAccount,
	rescindInvite,
	updateMultiUserAccount
} from './services/multi-user-accounts/multi-user-accounts.ts';

import {
	advanceActiveLearningPath,
	fetchActiveLearningPath,
	setActiveLearningPath
} from './services/my-path/active-path.ts';

import {
	createDailySession,
	fetchDailySession
} from './services/my-path/daily-session.ts';

import {
	completeLearningPathIntroVideo,
	completeMethodIntroVideo,
	fetchLearningPathLessons,
	fetchLearningPathProgressCheckLessons,
	getActivePath,
	getDailySession,
	getEnrichedLearningPath,
	getEnrichedLearningPaths,
	getLearningPathLessonsByIds,
	isNextLessonLocked,
	mapContentToParent,
	resetActiveLearningPath,
	resetAllLearningPaths,
	startLearningPath,
	updateDailySession
} from './services/my-path/learning-paths.ts';

import {
	fetchLinearizedLearningPaths
} from './services/my-path/linearized-path.ts';

import {
	fetchQuizAnswers,
	storeQuizAnswers
} from './services/my-path/placement-quiz.ts';

import {
	completeMyPathIntroVideo,
	completePreroll
} from './services/my-path/preroll.ts';

import {
	deleteAllNotifications,
	deleteNotification,
	fetchLiveEventPollingState,
	fetchNotificationSettings,
	fetchNotifications,
	fetchUnreadCount,
	markAllNotificationsAsRead,
	markNotificationAsRead,
	markNotificationAsUnread,
	pauseLiveEventPolling,
	restoreNotification,
	startLiveEventPolling,
	updateNotificationSetting
} from './services/notifications/notifications.js';

import {
	blockContentToHtml,
	fetchAllPublicAnnouncements,
	fetchPublicAnnouncement
} from './services/notifications/public-announcements.ts';

import {
	getRecentActivityOffline
} from './services/offline/activities.ts';

import {
	getPracticeSessionsOffline,
	getWeeklyPracticeSessionsOffline,
	otherStatsOffline
} from './services/offline/practices.ts';

import {
	contentStatusCompletedManyOffline,
	contentStatusCompletedOffline,
	contentStatusResetOffline,
	contentStatusStartedOffline,
	recordWatchSessionOffline
} from './services/offline/progress.ts';

import {
	PermissionsAdapter,
	PermissionsV1Adapter,
	PermissionsV2Adapter,
	doesUserHaveMembership,
	fetchUserPermissions,
	getPermissionsAdapter,
	getPermissionsVersion,
	isUserFreeTier,
	reset
} from './services/permissions/index.ts';

import {
	emitProgressSaved,
	onProgressSaved
} from './services/progress-events.js';

import {
	getProgressRows,
	getUserPinProgressKey,
	pinProgressRow,
	setUserPinnedProgressRow,
	unpinProgressRow
} from './services/progress-row/base.js';

import {
	assignModeratorToComment,
	closeComment,
	createComment,
	deleteComment,
	editComment,
	fetchComment,
	fetchCommentRelies,
	fetchComments,
	fetchContentPageUserData,
	fetchLikeCount,
	fetchLiveStreamData,
	fetchRecentUserActivities,
	fetchTopComment,
	fetchUserPracticeMeta,
	fetchUserPracticeNotes,
	fetchUserPractices,
	likeComment,
	openComment,
	postPlaylistContentEngaged,
	replyToComment,
	reportComment,
	restoreComment,
	setStudentViewForUser,
	unassignModeratorToComment,
	unlikeComment
} from './services/railcontent.js';

import {
	fetchSimilarItems,
	getRecommendedForYou,
	rankCategories,
	rankItems,
	recommendations
} from './services/recommendations.ts';

import {
	getReportIssueOptions,
	report
} from './services/reporting/reporting.ts';

import {
	buildEntityAndTotalQuery,
	fetchAll,
	fetchAllFilterOptions,
	fetchBrandsByContentIds,
	fetchByRailContentId,
	fetchByRailContentIds,
	fetchByReference,
	fetchChatAndLiveEnvent,
	fetchComingSoon,
	fetchCommentModContentData,
	fetchContentRows,
	fetchContentTypeCounts,
	fetchCourseCollectionData,
	fetchLeaving,
	fetchLessonContent,
	fetchLessonsFeaturingThisContent,
	fetchLiveEvent,
	fetchMetadata,
	fetchMethodV2IntroVideo,
	fetchMethodV2Structure,
	fetchMethodV2StructureFromId,
	fetchNewReleases,
	fetchOtherSongVersions,
	fetchOwnedContent,
	fetchPackData,
	fetchParentChildRelationshipsFor,
	fetchPlayAlongsCount,
	fetchRecent,
	fetchRelatedLessons,
	fetchRelatedRecommendedContent,
	fetchRelatedSongs,
	fetchReturning,
	fetchSanity,
	fetchScheduledAndNewReleases,
	fetchScheduledReleases,
	fetchShows,
	fetchShowsData,
	fetchSiblingContent,
	fetchSongArtistCount,
	fetchSongById,
	fetchTabData,
	fetchTopLevelParentId,
	fetchUpcomingEvents,
	getHierarchies,
	getHierarchy,
	getSanityDate,
	getSongTypesFor,
	getSortOrder,
	hasAnyMethodV2IntroCompleted,
	jumpToContinueContent
} from './services/sanity.js';

import {
	searchAlgolia
} from './services/search.ts';

import {
	clearState
} from './services/state.ts';

import {
	generateCommentUrl,
	generateContentUrl,
	generateContentUrlWithDomain,
	generateForumPostUrl,
	generatePlaylistUrl
} from './services/urlBuilder.ts';

import {
	confirmEmailChange,
	createPendingAccount,
	deleteAccount,
	maskEmail,
	numberOfActiveUsers,
	requestEmailChange,
	resetPassword,
	sendAccountSetupEmail,
	sendPasswordResetEmail,
	setupAccount,
	status,
	toggleStudentView
} from './services/user/account.ts';

import {
	fetchChatSettings
} from './services/user/chat.js';

import {
	fetchInterests,
	fetchUninterests,
	markContentAsInterested,
	markContentAsNotInterested,
	removeContentAsInterested,
	removeContentAsNotInterested
} from './services/user/interests.js';

import {
	blockUser,
	blockedUsers,
	deletePicture,
	getUserData,
	getUserSignature,
	isUsernameAvailable,
	setUserSignature,
	toggleSignaturePrivate,
	unblockUser,
	updateBrand,
	updateDisplayName,
	uploadPicture,
	uploadPictureFromS3
} from './services/user/management.js';

import {
	fetchHasActivePlatformSubscription,
	fetchLastSubscriptionPlatform,
	fetchMemberships,
	fetchRechargeTokens,
	getUpgradePrice,
	grant30DaysAccessForLifetime,
	restorePurchases,
	upgradeSubscription
} from './services/user/memberships.ts';

import {
	getOnboardingRecommendedContent,
	getOnboardingStatus,
	initializeOnboardingFlow,
	startOnboarding,
	updateOnboarding,
	userOnboardingForBrand
} from './services/user/onboarding.ts';

import {
	fetchCustomerPayments
} from './services/user/payments.ts';

import {
	fetchPlayerSettings,
	updatePlayerSettings
} from './services/user/playerSettings.ts';

import {
	fetchPracticeGoals,
	updatePracticeGoals
} from './services/user/practiceGoals.ts';

import {
	deleteProfilePicture,
	otherStats,
	updateProfileVisibility
} from './services/user/profile.ts';

import {
	sendRevenueCatPurchaseMetadata
} from './services/user/revenuecat.ts';

import {
	listOAuthProviders,
	loginAsUser,
	loginWithMagicLink,
	redirectToOAuthProvider,
	requestMagicLoginLink,
	unlinkOAuthProvider,
	verifyOAuthToken
} from './services/user/session.ts';

import {
	generateAuthSessionUrl,
	login,
	logout
} from './services/user/sessions.js';

import {
	calculateLongestStreaks,
	createLessonNote,
	createPracticeNotes,
	deleteLessonNote,
	deletePracticeSession,
	deleteUserActivity,
	fetchRecentActivitiesActiveTabs,
	getContentIdsWithLessonNotes,
	getLessonNotes,
	getPracticeNotes,
	getPracticeSessions,
	getRecentActivity,
	getStreaksAndMessage,
	getUserMonthlyStats,
	getUserWeeklyStats,
	getWeeklyPracticeSessions,
	observeLessonNotes,
	recordUserActivity,
	recordUserPractice,
	refreshLessonNotes,
	removeUserPractice,
	restorePracticeSession,
	restoreUserActivity,
	restoreUserPractice,
	trackUserPractice,
	updateLessonNote,
	updatePracticeNotes,
	updateUserPractice
} from './services/userActivity.js';

import {
	whoLikedComment,
	whoLikedContent
} from './services/whoLiked.ts';

import {
	 default as EventsAPI 
} from './services/eventsAPI';

declare module 'musora-content-services' {
	export {
		PermissionsAdapter,
		PermissionsV1Adapter,
		PermissionsV2Adapter,
		acceptInvite,
		addContextToContent,
		addContextToLearningPaths,
		addItemToPlaylist,
		advanceActiveLearningPath,
		applyCloudflareWrapper,
		applySanityTransformations,
		assignModeratorToComment,
		blockContentToHtml,
		blockUser,
		blockedUsers,
		buildEntityAndTotalQuery,
		buildImageSRC,
		buildShareUrl,
		calculateLongestStreaks,
		claimPromotionalCampaign,
		clearAllCachedData,
		clearState,
		closeComment,
		completeLearningPathIntroVideo,
		completeMethodIntroVideo,
		completeMyPathIntroVideo,
		completePreroll,
		confirmEmailChange,
		contentStatusCompleted,
		contentStatusCompletedMany,
		contentStatusCompletedManyOffline,
		contentStatusCompletedOffline,
		contentStatusReset,
		contentStatusResetOffline,
		contentStatusStarted,
		contentStatusStartedOffline,
		convertToTimeZone,
		createAccount,
		createAudioChunkUploader,
		createComment,
		createDailySession,
		createForumCategory,
		createInvites,
		createLessonNote,
		createPendingAccount,
		createPlaylist,
		createPost,
		createPracticeNotes,
		createThread,
		deleteAccount,
		deleteAllNotifications,
		deleteComment,
		deleteForumCategory,
		deleteItemsFromPlaylist,
		deleteLessonNote,
		deleteLessonRecordings,
		deleteNotification,
		deletePicture,
		deletePlaylist,
		deletePost,
		deletePracticeSession,
		deleteProfilePicture,
		deleteRecording,
		deleteThread,
		deleteUserActivity,
		dismissPromotionalCampaign,
		doesUserHaveMembership,
		downsamplePeaks,
		duplicatePlaylist,
		editComment,
		emitProgressSaved,
		enrollUserInGuidedCourse,
		estimateClockOffset,
		extractFromRecordId,
		extractSanityUrl,
		featureFlags,
		fetchActiveLearningPath,
		fetchAll,
		fetchAllFilterOptions,
		fetchAllPublicAnnouncements,
		fetchArtistBySlug,
		fetchArtistLessons,
		fetchArtists,
		fetchAudioSettings,
		fetchAvailablePromotionalCampaigns,
		fetchBrandsByContentIds,
		fetchByRailContentId,
		fetchByRailContentIds,
		fetchByReference,
		fetchCertificate,
		fetchChatAndLiveEnvent,
		fetchChatSettings,
		fetchComingSoon,
		fetchComment,
		fetchCommentModContentData,
		fetchCommentRelies,
		fetchComments,
		fetchCommunityGuidelines,
		fetchContentPageUserData,
		fetchContentRows,
		fetchContentTypeCounts,
		fetchCourseCollectionData,
		fetchCustomerPayments,
		fetchDailySession,
		fetchEnrollmentPageMetadata,
		fetchFollowedThreads,
		fetchForumCategories,
		fetchGenreBySlug,
		fetchGenreLessons,
		fetchGenres,
		fetchHasActivePlatformSubscription,
		fetchInstructorBySlug,
		fetchInstructorLessons,
		fetchInstructors,
		fetchInterests,
		fetchInvite,
		fetchLastSubscriptionPlatform,
		fetchLatestThreads,
		fetchLearningPathCount,
		fetchLearningPathLessons,
		fetchLearningPathProgressCheckLessons,
		fetchLeaving,
		fetchLessonContent,
		fetchLessonsFeaturingThisContent,
		fetchLikeCount,
		fetchLinearizedLearningPaths,
		fetchLiveEvent,
		fetchLiveEventPollingState,
		fetchLiveStreamData,
		fetchMarketingAll,
		fetchMarketingFaqs,
		fetchMarketingPracticeGoals,
		fetchMarketingStats,
		fetchMarketingTestimonials,
		fetchMemberships,
		fetchMetadata,
		fetchMethodV2IntroVideo,
		fetchMethodV2Structure,
		fetchMethodV2StructureFromId,
		fetchNewReleases,
		fetchNotificationSettings,
		fetchNotifications,
		fetchOtherSongVersions,
		fetchOwnedContent,
		fetchPackData,
		fetchParentChildRelationshipsFor,
		fetchPlayAlongsCount,
		fetchPlayerSettings,
		fetchPlaylist,
		fetchPlaylistItems,
		fetchPost,
		fetchPosts,
		fetchPracticeGoals,
		fetchPreboardingSongs,
		fetchPromotionalCampaigns,
		fetchPublicAnnouncement,
		fetchQuizAnswers,
		fetchRecent,
		fetchRecentActivitiesActiveTabs,
		fetchRecentUserActivities,
		fetchRechargeTokens,
		fetchRelatedLessons,
		fetchRelatedRecommendedContent,
		fetchRelatedSongs,
		fetchReturning,
		fetchSanity,
		fetchScheduledAndNewReleases,
		fetchScheduledReleases,
		fetchShows,
		fetchShowsData,
		fetchSiblingContent,
		fetchSimilarItems,
		fetchSongAndLessonCounts,
		fetchSongArtistCount,
		fetchSongById,
		fetchTabData,
		fetchThread,
		fetchThreads,
		fetchTopComment,
		fetchTopLevelParentId,
		fetchUninterests,
		fetchUnreadCount,
		fetchUpcomingEvents,
		fetchUserCampaignStates,
		fetchUserPermissions,
		fetchUserPlaylists,
		fetchUserPracticeMeta,
		fetchUserPracticeNotes,
		fetchUserPractices,
		fetchUsersMultiAccountDetails,
		filterCoursesInCourseCollections,
		flushWatchSession,
		followThread,
		formatDurationMs,
		generateAuthSessionUrl,
		generateCommentUrl,
		generateContentUrl,
		generateContentUrlWithDomain,
		generateForumPostUrl,
		generatePlaylistUrl,
		generateRecordId,
		getActiveDiscussions,
		getActivePath,
		getAllCompleted,
		getAllCompletedByIds,
		getAllStarted,
		getAllStartedOrCompleted,
		getAwardStatistics,
		getAwardsUnlockedByCompleting,
		getBadgeFields,
		getCombinedAudioUrl,
		getCompletedAwards,
		getCompletedAwardsByUser,
		getContentAwards,
		getContentAwardsByIds,
		getContentIdsWithLessonNotes,
		getContentRows,
		getDailyFeedback,
		getDailySession,
		getDownloadUrl,
		getEndScreen,
		getEnrichedLearningPath,
		getEnrichedLearningPaths,
		getExtensionForMimeType,
		getFeedbackStatus,
		getHierarchies,
		getHierarchy,
		getIdsWhereLastAccessedFromMethod,
		getInProgressAwards,
		getLastInteractedOf,
		getLearningPathLessonsByIds,
		getLegacyMethods,
		getLessonContentRows,
		getLessonFeedback,
		getLessonNotes,
		getMCSVersion,
		getMimeTypeForExtension,
		getMonday,
		getMyRecordings,
		getNavigateTo,
		getNavigateToForMethod,
		getNavigateToForPlaylists,
		getNewAndUpcoming,
		getOnboardingRecommendedContent,
		getOnboardingStatus,
		getOwnedContent,
		getPermissionsAdapter,
		getPermissionsVersion,
		getPracticeNotes,
		getPracticeSessions,
		getPracticeSessionsOffline,
		getProgressDataByIds,
		getProgressDataByRecordIds,
		getProgressRows,
		getProgressState,
		getProgressStateByIds,
		getProgressStateByRecordIds,
		getRecent,
		getRecentActivity,
		getRecentActivityOffline,
		getRecommendedForYou,
		getRecordedContentIds,
		getRecordingIndicators,
		getRecordingPlaybackUrl,
		getRecordingTimeline,
		getReportIssueOptions,
		getResumeTimeSecondsByIds,
		getResumeTimeSecondsByRecordIds,
		getSanityDate,
		getScheduleContentRows,
		getSharedCombinedAudioUrl,
		getSharedRecording,
		getSongTypesFor,
		getSortOrder,
		getStartedOrCompletedProgressOnly,
		getStreaksAndMessage,
		getSupportedFormats,
		getTabResults,
		getTimeRemainingUntilLocal,
		getToday,
		getUpgradePrice,
		getUserData,
		getUserMonthlyStats,
		getUserPinProgressKey,
		getUserSignature,
		getUserWeeklyStats,
		getWatchedMethodLessonCount,
		getWaveformPeaks,
		getWeekNumber,
		getWeeklyFeedback,
		getWeeklyPracticeSessions,
		getWeeklyPracticeSessionsOffline,
		globalConfig,
		grant30DaysAccessForLifetime,
		guidedCourses,
		hasAnyMethodV2IntroCompleted,
		initializeEnvVar,
		initializeOnboardingFlow,
		initializeService,
		isBucketUrl,
		isContentLiked,
		isContentLikedByIds,
		isFormatSupported,
		isNextDay,
		isNextLessonLocked,
		isSameDate,
		isUserFreeTier,
		isUsernameAvailable,
		jumpToContinueContent,
		jumpToPost,
		likeComment,
		likeContent,
		likePlaylist,
		likePost,
		listOAuthProviders,
		listRecordings,
		lockThread,
		logRateChangeEvent,
		logResumeEvent,
		logSeekEvent,
		login,
		loginAsUser,
		loginWithMagicLink,
		logout,
		mapContentToParent,
		markAllNotificationsAsRead,
		markContentAsInterested,
		markContentAsNotInterested,
		markNotificationAsRead,
		markNotificationAsUnread,
		markThreadAsRead,
		maskEmail,
		monotonicNow,
		numberOfActiveUsers,
		observeLessonNotes,
		onProgressSaved,
		openComment,
		otherStats,
		otherStatsOffline,
		pauseLiveEventPolling,
		pinProgressRow,
		pinThread,
		postPlaylistContentEngaged,
		rankCategories,
		rankItems,
		recommendations,
		recordUserActivity,
		recordUserPractice,
		recordWatchSession,
		recordWatchSessionOffline,
		redirectToOAuthProvider,
		refreshLessonNotes,
		registerAwardCallback,
		registerProgressCallback,
		removeContentAsInterested,
		removeContentAsNotInterested,
		removeUserFromActiveMultiUserAccount,
		removeUserPractice,
		renameRecording,
		replyToComment,
		report,
		reportComment,
		reportPlaylist,
		requestEmailChange,
		requestFeedback,
		requestMagicLoginLink,
		rescindInvite,
		reset,
		resetActiveLearningPath,
		resetAllAwards,
		resetAllLearningPaths,
		resetPassword,
		resolveCampaignPlaceholders,
		restoreComment,
		restoreItemFromPlaylist,
		restoreNotification,
		restorePracticeSession,
		restorePurchases,
		restoreRecordings,
		restoreUserActivity,
		restoreUserPractice,
		search,
		searchAlgolia,
		sendAccountSetupEmail,
		sendPasswordResetEmail,
		sendRevenueCatPurchaseMetadata,
		setActiveLearningPath,
		setSessionUserData,
		setStudentViewForUser,
		setUserPinnedProgressRow,
		setUserSignature,
		setupAccount,
		shareRecording,
		startLearningPath,
		startLiveEventPolling,
		startOnboarding,
		startSession,
		status,
		stopSession,
		stopSessionOnPageExit,
		storeQuizAnswers,
		toDayjs,
		toLocalDay,
		togglePlaylistPrivate,
		toggleSignaturePrivate,
		toggleStudentView,
		trackAudioRecordingSession,
		trackUserPractice,
		unEnrollUserInGuidedCourse,
		unassignModeratorToComment,
		unblockUser,
		undeletePlaylist,
		unfollowThread,
		unlikeComment,
		unlikeContent,
		unlikePlaylist,
		unlikePost,
		unlinkOAuthProvider,
		unlockThread,
		unpinProgressRow,
		unpinThread,
		unshareRecording,
		updateAudioSettings,
		updateBrand,
		updateDailySession,
		updateDisplayName,
		updateForumCategory,
		updateLessonNote,
		updateMultiUserAccount,
		updateNotificationSetting,
		updateOnboarding,
		updatePlayerSettings,
		updatePlaylist,
		updatePost,
		updatePracticeGoals,
		updatePracticeNotes,
		updateProfileVisibility,
		updateSessionConfig,
		updateThread,
		updateUserPractice,
		upgradeSubscription,
		uploadPicture,
		uploadPictureFromS3,
		userOnboardingForBrand,
		verifyImageSRC,
		verifyLocalDataContext,
		verifyOAuthToken,
		whoLikedComment,
		whoLikedContent,
		whoLikedPost,
	}
}

export default EventsAPI
