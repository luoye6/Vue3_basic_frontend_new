declare namespace API {
  type Barrage = {
    createTime?: string;
    id?: number;
    isDelete?: number;
    isSelected?: number;
    message?: string;
    updateTime?: string;
    userAvatar?: string;
    userId?: number;
  };

  type BarrageAddRequest = {
    message?: string;
    userAvatar?: string;
  };

  type BarrageQueryRequest = {
    createTime?: string;
    current?: number;
    id?: number;
    isSelected?: number;
    message?: string;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
    updateTime?: string;
    userAvatar?: string;
    userId?: number;
  };

  type BarrageUpdateRequest = {
    id?: number;
    isSelected?: number;
    message?: string;
    userAvatar?: string;
    userId?: number;
  };

  type BarrageVO = {
    id?: number;
    isSelected?: number;
    message?: string;
    userAvatar?: string;
    userId?: number;
  };

  type BaseResponseBarrageVO_ = {
    code?: number;
    data?: BarrageVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseBoolean_ = {
    code?: number;
    data?: boolean;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseCommentVO_ = {
    code?: number;
    data?: CommentVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseInt_ = {
    code?: number;
    data?: number;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseListCommentVO_ = {
    code?: number;
    data?: CommentVO[];
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseListMapStringObject_ = {
    code?: number;
    data?: MapStringObject_[];
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseListMyCommentVO_ = {
    code?: number;
    data?: MyCommentVO[];
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseLoginUserVO_ = {
    code?: number;
    data?: LoginUserVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseLong_ = {
    code?: number;
    data?: number;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseNoticeVO_ = {
    code?: number;
    data?: NoticeVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageBarrage_ = {
    code?: number;
    data?: PageBarrage_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageBarrageVO_ = {
    code?: number;
    data?: PageBarrageVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageComment_ = {
    code?: number;
    data?: PageComment_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageCommentVO_ = {
    code?: number;
    data?: PageCommentVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageNotice_ = {
    code?: number;
    data?: PageNotice_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageNoticeVO_ = {
    code?: number;
    data?: PageNoticeVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePagePost_ = {
    code?: number;
    data?: PagePost_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePagePostVO_ = {
    code?: number;
    data?: PagePostVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageQuestion_ = {
    code?: number;
    data?: PageQuestion_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageQuestionBank_ = {
    code?: number;
    data?: PageQuestionBank_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageQuestionBankQuestion_ = {
    code?: number;
    data?: PageQuestionBankQuestion_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageQuestionBankQuestionVO_ = {
    code?: number;
    data?: PageQuestionBankQuestionVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageQuestionBankVO_ = {
    code?: number;
    data?: PageQuestionBankVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageQuestionVO_ = {
    code?: number;
    data?: PageQuestionVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUser_ = {
    code?: number;
    data?: PageUser_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserAiMessage_ = {
    code?: number;
    data?: PageUserAiMessage_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserAiMessageVO_ = {
    code?: number;
    data?: PageUserAiMessageVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserQuestionFavorites_ = {
    code?: number;
    data?: PageUserQuestionFavorites_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserQuestionFavoritesVO_ = {
    code?: number;
    data?: PageUserQuestionFavoritesVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserQuestionRecord_ = {
    code?: number;
    data?: PageUserQuestionRecord_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserQuestionRecordVO_ = {
    code?: number;
    data?: PageUserQuestionRecordVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePageUserVO_ = {
    code?: number;
    data?: PageUserVO_;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponsePostVO_ = {
    code?: number;
    data?: PostVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseQuestionBankQuestionVO_ = {
    code?: number;
    data?: QuestionBankQuestionVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseQuestionBankVO_ = {
    code?: number;
    data?: QuestionBankVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseQuestionVO_ = {
    code?: number;
    data?: QuestionVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseString_ = {
    code?: number;
    data?: string;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUser_ = {
    code?: number;
    data?: User;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUserAiMessage_ = {
    code?: number;
    data?: UserAiMessage;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUserAiMessageVO_ = {
    code?: number;
    data?: UserAiMessageVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUserQuestionFavoritesVO_ = {
    code?: number;
    data?: UserQuestionFavoritesVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUserQuestionRecordVO_ = {
    code?: number;
    data?: UserQuestionRecordVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type BaseResponseUserVO_ = {
    code?: number;
    data?: UserVO;
    hashMap?: Record<string, any>;
    message?: string;
  };

  type checkUsingGETParams = {
    /** echostr */
    echostr?: string;
    /** nonce */
    nonce?: string;
    /** signature */
    signature?: string;
    /** timestamp */
    timestamp?: string;
  };

  type Comment = {
    ancestorId?: number;
    content?: string;
    createTime?: string;
    id?: number;
    isDelete?: number;
    parentId?: number;
    postId?: number;
    updateTime?: string;
    userId?: number;
  };

  type CommentAddRequest = {
    content?: string;
    parentId?: number;
    postId?: number;
  };

  type CommentEditRequest = {
    content?: string;
    id?: number;
  };

  type CommentQueryRequest = {
    ancestorId?: number;
    content?: string;
    current?: number;
    id?: number;
    pageSize?: number;
    parentId?: number;
    postId?: number;
    sortField?: string;
    sortOrder?: string;
    userId?: number;
  };

  type CommentUpdateRequest = {
    content?: string;
    id?: number;
    parentId?: number;
    postId?: number;
    userId?: number;
  };

  type CommentVO = {
    ancestorId?: number;
    content?: string;
    createTime?: string;
    id?: number;
    parentId?: number;
    postId?: number;
    repliedUser?: UserVO;
    replies?: CommentVO[];
    updateTime?: string;
    user?: UserVO;
    userId?: number;
  };

  type DeleteRequest = {
    id?: number;
  };

  type getBarrageVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getCommentByPostIdUsingGETParams = {
    /** postId */
    postId?: number;
  };

  type getCommentVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getNoticeVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getPostVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getQuestionBankQuestionVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getQuestionBankVOByIdUsingGETParams = {
    current?: number;
    description?: string;
    id?: number;
    needQueryQuestionList?: boolean;
    notId?: number;
    pageSize?: number;
    picture?: string;
    searchText?: string;
    sortField?: string;
    sortOrder?: string;
    title?: string;
    userId?: number;
  };

  type getQuestionVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getUserAiMessageVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getUserByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getUserQuestionFavoritesVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getUserQuestionRecordVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type getUserSignRecordsByYearUsingGETParams = {
    /** userId */
    userId: number;
  };

  type getUserVOByIdUsingGETParams = {
    /** id */
    id?: number;
  };

  type LoginUserVO = {
    balance?: number;
    createTime?: string;
    id?: number;
    updateTime?: string;
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
  };

  type MapStringObject_ = true;

  type MyCommentVO = {
    content?: string;
    id?: number;
    postContent?: string;
    postId?: number;
    postTitle?: string;
    updateTime?: string;
  };

  type Notice = {
    createTime?: string;
    id?: number;
    isDelete?: number;
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
    updateTime?: string;
  };

  type NoticeAddRequest = {
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
  };

  type NoticeQueryRequest = {
    current?: number;
    id?: number;
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
  };

  type NoticeUpdateRequest = {
    id?: number;
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
  };

  type NoticeVO = {
    createTime?: string;
    id?: number;
    noticeAdminId?: number;
    noticeContent?: string;
    noticeTitle?: string;
    updateTime?: string;
    user?: UserVO;
  };

  type OrderItem = {
    asc?: boolean;
    column?: string;
  };

  type PageBarrage_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Barrage[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageBarrageVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: BarrageVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageComment_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Comment[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageCommentVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: CommentVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageNotice_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Notice[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageNoticeVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: NoticeVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PagePost_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Post[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PagePostVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: PostVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestion_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: Question[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionBank_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionBank[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionBankQuestion_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionBankQuestion[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionBankQuestionVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionBankQuestionVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionBankVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionBankVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageQuestionVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: QuestionVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUser_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: User[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserAiMessage_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserAiMessage[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserAiMessageVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserAiMessageVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserQuestionFavorites_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserQuestionFavorites[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserQuestionFavoritesVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserQuestionFavoritesVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserQuestionRecord_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserQuestionRecord[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserQuestionRecordVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserQuestionRecordVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type PageUserVO_ = {
    countId?: string;
    current?: number;
    maxLimit?: number;
    optimizeCountSql?: boolean;
    orders?: OrderItem[];
    pages?: number;
    records?: UserVO[];
    searchCount?: boolean;
    size?: number;
    total?: number;
  };

  type Post = {
    content?: string;
    createTime?: string;
    favourNum?: number;
    id?: number;
    isDelete?: number;
    tags?: string;
    thumbNum?: number;
    title?: string;
    updateTime?: string;
    userId?: number;
  };

  type PostAddRequest = {
    content?: string;
    tags?: string[];
    title?: string;
  };

  type PostEditRequest = {
    content?: string;
    id?: number;
    tags?: string[];
    title?: string;
  };

  type PostFavourAddRequest = {
    postId?: number;
  };

  type PostFavourQueryRequest = {
    current?: number;
    pageSize?: number;
    postQueryRequest?: PostQueryRequest;
    sortField?: string;
    sortOrder?: string;
    userId?: number;
  };

  type PostQueryRequest = {
    content?: string;
    current?: number;
    favourUserId?: number;
    id?: number;
    notId?: number;
    orTags?: string[];
    pageSize?: number;
    searchText?: string;
    sortField?: string;
    sortOrder?: string;
    tags?: string[];
    title?: string;
    userId?: number;
  };

  type PostThumbAddRequest = {
    postId?: number;
  };

  type PostUpdateRequest = {
    content?: string;
    id?: number;
    tags?: string[];
    title?: string;
  };

  type PostVO = {
    content?: string;
    createTime?: string;
    favourNum?: number;
    hasFavour?: boolean;
    hasThumb?: boolean;
    id?: number;
    tagList?: string[];
    thumbNum?: number;
    title?: string;
    updateTime?: string;
    user?: UserVO;
    userId?: number;
  };

  type Question = {
    answer?: string;
    content?: string;
    createTime?: string;
    difficulty?: string;
    editTime?: string;
    favourNum?: number;
    id?: number;
    isDelete?: number;
    tags?: string;
    title?: string;
    updateTime?: string;
    userId?: number;
    viewNum?: number;
  };

  type QuestionAddRequest = {
    answer?: string;
    content?: string;
    difficulty?: string;
    tags?: string[];
    title?: string;
  };

  type QuestionBank = {
    createTime?: string;
    description?: string;
    editTime?: string;
    id?: number;
    isDelete?: number;
    picture?: string;
    title?: string;
    updateTime?: string;
    userId?: number;
  };

  type QuestionBankAddRequest = {
    description?: string;
    picture?: string;
    title?: string;
  };

  type QuestionBankEditRequest = {
    description?: string;
    id?: number;
    picture?: string;
    title?: string;
  };

  type QuestionBankQueryRequest = {
    current?: number;
    description?: string;
    id?: number;
    needQueryQuestionList?: boolean;
    notId?: number;
    pageSize?: number;
    picture?: string;
    searchText?: string;
    sortField?: string;
    sortOrder?: string;
    title?: string;
    userId?: number;
  };

  type QuestionBankQuestion = {
    createTime?: string;
    id?: number;
    questionBankId?: number;
    questionId?: number;
    updateTime?: string;
    userId?: number;
  };

  type QuestionBankQuestionAddRequest = {
    questionBankId?: number;
    questionId?: number;
  };

  type QuestionBankQuestionQueryRequest = {
    current?: number;
    id?: number;
    notId?: number;
    pageSize?: number;
    questionBankId?: number;
    questionId?: number;
    sortField?: string;
    sortOrder?: string;
    userId?: number;
  };

  type QuestionBankQuestionRemoveRequest = {
    questionBankId?: number;
    questionId?: number;
  };

  type QuestionBankQuestionUpdateRequest = {
    id?: number;
    questionBankId?: number;
    questionId?: number;
  };

  type QuestionBankQuestionVO = {
    createTime?: string;
    id?: number;
    questionBankId?: number;
    questionId?: number;
    tagList?: string[];
    updateTime?: string;
    user?: UserVO;
    userId?: number;
  };

  type QuestionBankUpdateRequest = {
    description?: string;
    id?: number;
    picture?: string;
    title?: string;
  };

  type QuestionBankVO = {
    createTime?: string;
    description?: string;
    id?: number;
    picture?: string;
    questionPage?: PageQuestionVO_;
    title?: string;
    updateTime?: string;
    user?: UserVO;
    userId?: number;
  };

  type QuestionEditRequest = {
    answer?: string;
    content?: string;
    difficulty?: string;
    favourNum?: number;
    id?: number;
    tags?: string[];
    title?: string;
    viewNum?: number;
  };

  type QuestionQueryRequest = {
    answer?: string;
    content?: string;
    current?: number;
    difficulty?: string;
    id?: number;
    notId?: number;
    pageSize?: number;
    questionBankId?: number;
    searchText?: string;
    sortField?: string;
    sortOrder?: string;
    tags?: string[];
    title?: string;
    userId?: number;
  };

  type QuestionUpdateRequest = {
    answer?: string;
    content?: string;
    difficulty?: string;
    favourNum?: number;
    id?: number;
    tags?: string[];
    title?: string;
    viewNum?: number;
  };

  type QuestionVO = {
    answer?: string;
    content?: string;
    createTime?: string;
    difficulty?: string;
    favourNum?: number;
    id?: number;
    tagList?: string[];
    title?: string;
    updateTime?: string;
    user?: UserVO;
    userId?: number;
    viewNum?: number;
  };

  type uploadFileUsingPOSTParams = {
    biz?: string;
  };

  type User = {
    balance?: number;
    createTime?: string;
    editTime?: string;
    id?: number;
    isDelete?: number;
    mpOpenId?: string;
    unionId?: string;
    updateTime?: string;
    userAccount?: string;
    userAvatar?: string;
    userName?: string;
    userPassword?: string;
    userProfile?: string;
    userRole?: string;
  };

  type UserAddRequest = {
    userAccount?: string;
    userAvatar?: string;
    userName?: string;
    userRole?: string;
  };

  type UserAiMessage = {
    aiGenerateText?: string;
    createTime?: string;
    id?: number;
    isDelete?: number;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageAddRequest = {
    aiGenerateText?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageEditRequest = {
    aiGenerateText?: string;
    createTime?: string;
    id?: number;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageQueryRequest = {
    aiGenerateText?: string;
    createTime?: string;
    current?: number;
    id?: number;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageUpdateRequest = {
    aiGenerateText?: string;
    createTime?: string;
    id?: number;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type UserAiMessageVO = {
    aiGenerateText?: string;
    createTime?: string;
    id?: number;
    updateTime?: string;
    userId?: number;
    userInputText?: string;
  };

  type userLoginByWxOpenUsingGETParams = {
    /** code */
    code: string;
  };

  type UserLoginRequest = {
    userAccount?: string;
    userPassword?: string;
  };

  type UserQueryRequest = {
    balance?: number;
    current?: number;
    id?: number;
    mpOpenId?: string;
    pageSize?: number;
    sortField?: string;
    sortOrder?: string;
    unionId?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
  };

  type UserQuestionFavorites = {
    createTime?: string;
    id?: number;
    isDelete?: number;
    questionId?: number;
    remark?: string;
    status?: number;
    updateTime?: string;
    userId?: number;
  };

  type UserQuestionFavoritesAddRequest = {
    questionId?: number;
    remark?: string;
    status?: number;
    userId?: number;
  };

  type UserQuestionFavoritesEditRequest = {
    id?: number;
    questionId?: number;
    remark?: string;
    status?: number;
    userId?: number;
  };

  type UserQuestionFavoritesQueryRequest = {
    current?: number;
    id?: number;
    pageSize?: number;
    questionId?: number;
    remark?: string;
    sortField?: string;
    sortOrder?: string;
    status?: number;
    tagList?: string[];
    title?: string;
    userId?: number;
  };

  type UserQuestionFavoritesUpdateRequest = {
    id?: number;
    questionId?: number;
    remark?: string;
    status?: number;
    userId?: number;
  };

  type UserQuestionFavoritesVO = {
    createTime?: string;
    id?: number;
    questionId?: number;
    remark?: string;
    status?: number;
    updateTime?: string;
    userId?: number;
  };

  type UserQuestionRecord = {
    createTime?: string;
    doQuestionNum?: number;
    id?: number;
    signDate?: string;
    updateTime?: string;
    userId?: number;
  };

  type UserQuestionRecordAddRequest = {
    doQuestionNum?: number;
    signDate?: string;
    userId?: number;
  };

  type UserQuestionRecordEditRequest = {
    createTime?: string;
    doQuestionNum?: number;
    id?: number;
    signDate?: string;
    updateTime?: string;
    userId?: number;
  };

  type UserQuestionRecordQueryRequest = {
    createTime?: string;
    current?: number;
    doQuestionNum?: number;
    id?: number;
    pageSize?: number;
    signDate?: string;
    sortField?: string;
    sortOrder?: string;
    updateTime?: string;
    userId?: number;
  };

  type UserQuestionRecordUpdateRequest = {
    createTime?: string;
    doQuestionNum?: number;
    id?: number;
    signDate?: string;
    updateTime?: string;
    userId?: number;
  };

  type UserQuestionRecordVO = {
    createTime?: string;
    doQuestionNum?: number;
    id?: number;
    signDate?: string;
    updateTime?: string;
    userId?: number;
  };

  type UserRegisterRequest = {
    checkPassword?: string;
    userAccount?: string;
    userPassword?: string;
  };

  type UserUpdateMyRequest = {
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
  };

  type UserUpdateRequest = {
    balance?: number;
    id?: number;
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
  };

  type UserVO = {
    balance?: number;
    createTime?: string;
    id?: number;
    userAvatar?: string;
    userName?: string;
    userProfile?: string;
    userRole?: string;
  };
}
