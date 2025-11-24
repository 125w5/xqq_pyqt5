import * as $protobuf from "@ohos/protobufjs";
import Long = require("long");
/** Namespace com. */
export namespace com {

    /** Namespace tencent. */
    namespace tencent {

        /** Namespace push. */
        namespace push {

            /** Namespace pb. */
            namespace pb {

                /** Properties of a SetTokenReq. */
                interface ISetTokenReq {

                    /** SetTokenReq uin */
                    uin: (number|Long);

                    /** SetTokenReq voipToken */
                    voipToken?: (number[]|null);

                    /** SetTokenReq tokenId */
                    tokenId?: (number[]|null);

                    /** SetTokenReq newToken */
                    newToken?: (Uint8Array|null);

                    /** SetTokenReq newVoipToken */
                    newVoipToken?: (Uint8Array|null);

                    /** SetTokenReq voipFlag */
                    voipFlag?: (number[]|null);

                    /** SetTokenReq photoPush */
                    photoPush?: (number|null);

                    /** SetTokenReq scenes */
                    scenes?: (number|null);

                    /** SetTokenReq pushMsg */
                    pushMsg?: (number|null);

                    /** SetTokenReq pushQzone */
                    pushQzone?: (number|null);

                    /** SetTokenReq pushSound */
                    pushSound?: (string|null);

                    /** SetTokenReq emptySound */
                    emptySound?: (string|null);

                    /** SetTokenReq videoSound */
                    videoSound?: (string|null);

                    /** SetTokenReq enterVersion */
                    enterVersion?: (number|null);

                    /** SetTokenReq groupProSwitch */
                    groupProSwitch?: (number|null);

                    /** SetTokenReq devType */
                    devType?: (string|null);

                    /** SetTokenReq osVersion */
                    osVersion?: (string|null);

                    /** SetTokenReq notifySwitch */
                    notifySwitch?: (number|null);

                    /** SetTokenReq bindUinNotifySwitch */
                    bindUinNotifySwitch?: (number|null);
                }

                /** Represents a SetTokenReq. */
                class SetTokenReq implements ISetTokenReq {

                    /**
                     * Constructs a new SetTokenReq.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.push.pb.ISetTokenReq);

                    /** SetTokenReq uin. */
                    public uin: (number|Long);

                    /** SetTokenReq voipToken. */
                    public voipToken: number[];

                    /** SetTokenReq tokenId. */
                    public tokenId: number[];

                    /** SetTokenReq newToken. */
                    public newToken: Uint8Array;

                    /** SetTokenReq newVoipToken. */
                    public newVoipToken: Uint8Array;

                    /** SetTokenReq voipFlag. */
                    public voipFlag: number[];

                    /** SetTokenReq photoPush. */
                    public photoPush: number;

                    /** SetTokenReq scenes. */
                    public scenes: number;

                    /** SetTokenReq pushMsg. */
                    public pushMsg: number;

                    /** SetTokenReq pushQzone. */
                    public pushQzone: number;

                    /** SetTokenReq pushSound. */
                    public pushSound: string;

                    /** SetTokenReq emptySound. */
                    public emptySound: string;

                    /** SetTokenReq videoSound. */
                    public videoSound: string;

                    /** SetTokenReq enterVersion. */
                    public enterVersion: number;

                    /** SetTokenReq groupProSwitch. */
                    public groupProSwitch: number;

                    /** SetTokenReq devType. */
                    public devType: string;

                    /** SetTokenReq osVersion. */
                    public osVersion: string;

                    /** SetTokenReq notifySwitch. */
                    public notifySwitch: number;

                    /** SetTokenReq bindUinNotifySwitch. */
                    public bindUinNotifySwitch: number;

                    /**
                     * Creates a new SetTokenReq instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns SetTokenReq instance
                     */
                    public static create(properties?: com.tencent.push.pb.ISetTokenReq): com.tencent.push.pb.SetTokenReq;

                    /**
                     * Encodes the specified SetTokenReq message. Does not implicitly {@link com.tencent.push.pb.SetTokenReq.verify|verify} messages.
                     * @param message SetTokenReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.push.pb.ISetTokenReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified SetTokenReq message, length delimited. Does not implicitly {@link com.tencent.push.pb.SetTokenReq.verify|verify} messages.
                     * @param message SetTokenReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.push.pb.ISetTokenReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a SetTokenReq message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns SetTokenReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.push.pb.SetTokenReq;

                    /**
                     * Decodes a SetTokenReq message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns SetTokenReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.push.pb.SetTokenReq;

                    /**
                     * Verifies a SetTokenReq message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a SetTokenReq message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns SetTokenReq
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.push.pb.SetTokenReq;

                    /**
                     * Creates a plain object from a SetTokenReq message. Also converts values to other types if specified.
                     * @param message SetTokenReq
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.push.pb.SetTokenReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this SetTokenReq to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for SetTokenReq
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a ForegroundReq. */
                interface IForegroundReq {

                    /** ForegroundReq uin */
                    uin: (number|Long);

                    /** ForegroundReq receivedVoipMsgCount */
                    receivedVoipMsgCount?: (number|null);
                }

                /** Represents a ForegroundReq. */
                class ForegroundReq implements IForegroundReq {

                    /**
                     * Constructs a new ForegroundReq.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.push.pb.IForegroundReq);

                    /** ForegroundReq uin. */
                    public uin: (number|Long);

                    /** ForegroundReq receivedVoipMsgCount. */
                    public receivedVoipMsgCount: number;

                    /**
                     * Creates a new ForegroundReq instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns ForegroundReq instance
                     */
                    public static create(properties?: com.tencent.push.pb.IForegroundReq): com.tencent.push.pb.ForegroundReq;

                    /**
                     * Encodes the specified ForegroundReq message. Does not implicitly {@link com.tencent.push.pb.ForegroundReq.verify|verify} messages.
                     * @param message ForegroundReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.push.pb.IForegroundReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified ForegroundReq message, length delimited. Does not implicitly {@link com.tencent.push.pb.ForegroundReq.verify|verify} messages.
                     * @param message ForegroundReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.push.pb.IForegroundReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a ForegroundReq message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns ForegroundReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.push.pb.ForegroundReq;

                    /**
                     * Decodes a ForegroundReq message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns ForegroundReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.push.pb.ForegroundReq;

                    /**
                     * Verifies a ForegroundReq message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a ForegroundReq message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns ForegroundReq
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.push.pb.ForegroundReq;

                    /**
                     * Creates a plain object from a ForegroundReq message. Also converts values to other types if specified.
                     * @param message ForegroundReq
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.push.pb.ForegroundReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this ForegroundReq to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for ForegroundReq
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a BackgroundReq. */
                interface IBackgroundReq {

                    /** BackgroundReq uin */
                    uin: (number|Long);

                    /** BackgroundReq c2cUnreadMsgCount */
                    c2cUnreadMsgCount?: (number|Long|null);

                    /** BackgroundReq grpUnread */
                    grpUnread?: (number|Long|null);

                    /** BackgroundReq disUnread */
                    disUnread?: (number|Long|null);

                    /** BackgroundReq disSessionList */
                    disSessionList?: (number[]|null);

                    /** BackgroundReq bindUinUnreadItemList */
                    bindUinUnreadItemList?: (com.tencent.push.pb.IBindUinUnreadItem[]|null);

                    /** BackgroundReq specialMessageUnreadList */
                    specialMessageUnreadList?: (com.tencent.push.pb.ISpecialMessageUnRead[]|null);

                    /** BackgroundReq videoFlag */
                    videoFlag?: (number|null);

                    /** BackgroundReq verifyUnread */
                    verifyUnread?: (number|null);

                    /** BackgroundReq recommendUnread */
                    recommendUnread?: (number|null);

                    /** BackgroundReq contactsUnread */
                    contactsUnread?: (number|null);

                    /** BackgroundReq publicAccountFolderInfoList */
                    publicAccountFolderInfoList?: (com.tencent.push.pb.IPublicAccountFolderInfo[]|null);

                    /** BackgroundReq documentUnread */
                    documentUnread?: (number|null);

                    /** BackgroundReq publicAccountSwitch */
                    publicAccountSwitch?: (number|null);

                    /** BackgroundReq notifySwitch */
                    notifySwitch?: (number|null);

                    /** BackgroundReq customUnreadList */
                    customUnreadList?: (com.tencent.push.pb.ICustomUnreadInfo[]|null);

                    /** BackgroundReq bindUinNotifySwitch */
                    bindUinNotifySwitch?: (number|null);

                    /** BackgroundReq bindUinUnreadStatus */
                    bindUinUnreadStatus?: (number|null);

                    /** BackgroundReq groupProUnread */
                    groupProUnread?: (number|null);

                    /** BackgroundReq groupProSwitch */
                    groupProSwitch?: (number|null);

                    /** BackgroundReq groupProNotifyBoxUnread */
                    groupProNotifyBoxUnread?: (number|Long|null);

                    /** BackgroundReq groupProSubscribedUnread */
                    groupProSubscribedUnread?: (number|Long|null);

                    /** BackgroundReq groupGuildUnread */
                    groupGuildUnread?: (number|Long|null);
                }

                /** Represents a BackgroundReq. */
                class BackgroundReq implements IBackgroundReq {

                    /**
                     * Constructs a new BackgroundReq.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.push.pb.IBackgroundReq);

                    /** BackgroundReq uin. */
                    public uin: (number|Long);

                    /** BackgroundReq c2cUnreadMsgCount. */
                    public c2cUnreadMsgCount: (number|Long);

                    /** BackgroundReq grpUnread. */
                    public grpUnread: (number|Long);

                    /** BackgroundReq disUnread. */
                    public disUnread: (number|Long);

                    /** BackgroundReq disSessionList. */
                    public disSessionList: number[];

                    /** BackgroundReq bindUinUnreadItemList. */
                    public bindUinUnreadItemList: com.tencent.push.pb.IBindUinUnreadItem[];

                    /** BackgroundReq specialMessageUnreadList. */
                    public specialMessageUnreadList: com.tencent.push.pb.ISpecialMessageUnRead[];

                    /** BackgroundReq videoFlag. */
                    public videoFlag: number;

                    /** BackgroundReq verifyUnread. */
                    public verifyUnread: number;

                    /** BackgroundReq recommendUnread. */
                    public recommendUnread: number;

                    /** BackgroundReq contactsUnread. */
                    public contactsUnread: number;

                    /** BackgroundReq publicAccountFolderInfoList. */
                    public publicAccountFolderInfoList: com.tencent.push.pb.IPublicAccountFolderInfo[];

                    /** BackgroundReq documentUnread. */
                    public documentUnread: number;

                    /** BackgroundReq publicAccountSwitch. */
                    public publicAccountSwitch: number;

                    /** BackgroundReq notifySwitch. */
                    public notifySwitch: number;

                    /** BackgroundReq customUnreadList. */
                    public customUnreadList: com.tencent.push.pb.ICustomUnreadInfo[];

                    /** BackgroundReq bindUinNotifySwitch. */
                    public bindUinNotifySwitch: number;

                    /** BackgroundReq bindUinUnreadStatus. */
                    public bindUinUnreadStatus: number;

                    /** BackgroundReq groupProUnread. */
                    public groupProUnread: number;

                    /** BackgroundReq groupProSwitch. */
                    public groupProSwitch: number;

                    /** BackgroundReq groupProNotifyBoxUnread. */
                    public groupProNotifyBoxUnread: (number|Long);

                    /** BackgroundReq groupProSubscribedUnread. */
                    public groupProSubscribedUnread: (number|Long);

                    /** BackgroundReq groupGuildUnread. */
                    public groupGuildUnread: (number|Long);

                    /**
                     * Creates a new BackgroundReq instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns BackgroundReq instance
                     */
                    public static create(properties?: com.tencent.push.pb.IBackgroundReq): com.tencent.push.pb.BackgroundReq;

                    /**
                     * Encodes the specified BackgroundReq message. Does not implicitly {@link com.tencent.push.pb.BackgroundReq.verify|verify} messages.
                     * @param message BackgroundReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.push.pb.IBackgroundReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified BackgroundReq message, length delimited. Does not implicitly {@link com.tencent.push.pb.BackgroundReq.verify|verify} messages.
                     * @param message BackgroundReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.push.pb.IBackgroundReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a BackgroundReq message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns BackgroundReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.push.pb.BackgroundReq;

                    /**
                     * Decodes a BackgroundReq message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns BackgroundReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.push.pb.BackgroundReq;

                    /**
                     * Verifies a BackgroundReq message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a BackgroundReq message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns BackgroundReq
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.push.pb.BackgroundReq;

                    /**
                     * Creates a plain object from a BackgroundReq message. Also converts values to other types if specified.
                     * @param message BackgroundReq
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.push.pb.BackgroundReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this BackgroundReq to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for BackgroundReq
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a BindUinUnreadItem. */
                interface IBindUinUnreadItem {

                    /** BindUinUnreadItem bindUinUnread */
                    bindUinUnread?: (number|Long|null);

                    /** BindUinUnreadItem bindUin */
                    bindUin?: (number|Long|null);

                    /** BindUinUnreadItem cookie */
                    cookie?: (Uint8Array|null);
                }

                /** Represents a BindUinUnreadItem. */
                class BindUinUnreadItem implements IBindUinUnreadItem {

                    /**
                     * Constructs a new BindUinUnreadItem.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.push.pb.IBindUinUnreadItem);

                    /** BindUinUnreadItem bindUinUnread. */
                    public bindUinUnread: (number|Long);

                    /** BindUinUnreadItem bindUin. */
                    public bindUin: (number|Long);

                    /** BindUinUnreadItem cookie. */
                    public cookie: Uint8Array;

                    /**
                     * Creates a new BindUinUnreadItem instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns BindUinUnreadItem instance
                     */
                    public static create(properties?: com.tencent.push.pb.IBindUinUnreadItem): com.tencent.push.pb.BindUinUnreadItem;

                    /**
                     * Encodes the specified BindUinUnreadItem message. Does not implicitly {@link com.tencent.push.pb.BindUinUnreadItem.verify|verify} messages.
                     * @param message BindUinUnreadItem message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.push.pb.IBindUinUnreadItem, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified BindUinUnreadItem message, length delimited. Does not implicitly {@link com.tencent.push.pb.BindUinUnreadItem.verify|verify} messages.
                     * @param message BindUinUnreadItem message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.push.pb.IBindUinUnreadItem, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a BindUinUnreadItem message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns BindUinUnreadItem
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.push.pb.BindUinUnreadItem;

                    /**
                     * Decodes a BindUinUnreadItem message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns BindUinUnreadItem
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.push.pb.BindUinUnreadItem;

                    /**
                     * Verifies a BindUinUnreadItem message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a BindUinUnreadItem message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns BindUinUnreadItem
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.push.pb.BindUinUnreadItem;

                    /**
                     * Creates a plain object from a BindUinUnreadItem message. Also converts values to other types if specified.
                     * @param message BindUinUnreadItem
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.push.pb.BindUinUnreadItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this BindUinUnreadItem to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for BindUinUnreadItem
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a SpecialMessageUnRead. */
                interface ISpecialMessageUnRead {

                    /** SpecialMessageUnRead bindUinUnread */
                    bindUinUnread?: (number|null);

                    /** SpecialMessageUnRead unreadNumber */
                    unreadNumber?: (number|null);
                }

                /** Represents a SpecialMessageUnRead. */
                class SpecialMessageUnRead implements ISpecialMessageUnRead {

                    /**
                     * Constructs a new SpecialMessageUnRead.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.push.pb.ISpecialMessageUnRead);

                    /** SpecialMessageUnRead bindUinUnread. */
                    public bindUinUnread: number;

                    /** SpecialMessageUnRead unreadNumber. */
                    public unreadNumber: number;

                    /**
                     * Creates a new SpecialMessageUnRead instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns SpecialMessageUnRead instance
                     */
                    public static create(properties?: com.tencent.push.pb.ISpecialMessageUnRead): com.tencent.push.pb.SpecialMessageUnRead;

                    /**
                     * Encodes the specified SpecialMessageUnRead message. Does not implicitly {@link com.tencent.push.pb.SpecialMessageUnRead.verify|verify} messages.
                     * @param message SpecialMessageUnRead message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.push.pb.ISpecialMessageUnRead, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified SpecialMessageUnRead message, length delimited. Does not implicitly {@link com.tencent.push.pb.SpecialMessageUnRead.verify|verify} messages.
                     * @param message SpecialMessageUnRead message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.push.pb.ISpecialMessageUnRead, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a SpecialMessageUnRead message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns SpecialMessageUnRead
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.push.pb.SpecialMessageUnRead;

                    /**
                     * Decodes a SpecialMessageUnRead message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns SpecialMessageUnRead
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.push.pb.SpecialMessageUnRead;

                    /**
                     * Verifies a SpecialMessageUnRead message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a SpecialMessageUnRead message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns SpecialMessageUnRead
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.push.pb.SpecialMessageUnRead;

                    /**
                     * Creates a plain object from a SpecialMessageUnRead message. Also converts values to other types if specified.
                     * @param message SpecialMessageUnRead
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.push.pb.SpecialMessageUnRead, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this SpecialMessageUnRead to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for SpecialMessageUnRead
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a PublicAccountFolderInfo. */
                interface IPublicAccountFolderInfo {

                    /** PublicAccountFolderInfo folderType */
                    folderType?: (number|null);

                    /** PublicAccountFolderInfo folderUnread */
                    folderUnread?: (number|null);

                    /** PublicAccountFolderInfo folderStatus */
                    folderStatus?: (number|null);

                    /** PublicAccountFolderInfo dwTimeStamp */
                    dwTimeStamp?: (number|Long|null);
                }

                /** Represents a PublicAccountFolderInfo. */
                class PublicAccountFolderInfo implements IPublicAccountFolderInfo {

                    /**
                     * Constructs a new PublicAccountFolderInfo.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.push.pb.IPublicAccountFolderInfo);

                    /** PublicAccountFolderInfo folderType. */
                    public folderType: number;

                    /** PublicAccountFolderInfo folderUnread. */
                    public folderUnread: number;

                    /** PublicAccountFolderInfo folderStatus. */
                    public folderStatus: number;

                    /** PublicAccountFolderInfo dwTimeStamp. */
                    public dwTimeStamp: (number|Long);

                    /**
                     * Creates a new PublicAccountFolderInfo instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns PublicAccountFolderInfo instance
                     */
                    public static create(properties?: com.tencent.push.pb.IPublicAccountFolderInfo): com.tencent.push.pb.PublicAccountFolderInfo;

                    /**
                     * Encodes the specified PublicAccountFolderInfo message. Does not implicitly {@link com.tencent.push.pb.PublicAccountFolderInfo.verify|verify} messages.
                     * @param message PublicAccountFolderInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.push.pb.IPublicAccountFolderInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified PublicAccountFolderInfo message, length delimited. Does not implicitly {@link com.tencent.push.pb.PublicAccountFolderInfo.verify|verify} messages.
                     * @param message PublicAccountFolderInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.push.pb.IPublicAccountFolderInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a PublicAccountFolderInfo message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns PublicAccountFolderInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.push.pb.PublicAccountFolderInfo;

                    /**
                     * Decodes a PublicAccountFolderInfo message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns PublicAccountFolderInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.push.pb.PublicAccountFolderInfo;

                    /**
                     * Verifies a PublicAccountFolderInfo message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a PublicAccountFolderInfo message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns PublicAccountFolderInfo
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.push.pb.PublicAccountFolderInfo;

                    /**
                     * Creates a plain object from a PublicAccountFolderInfo message. Also converts values to other types if specified.
                     * @param message PublicAccountFolderInfo
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.push.pb.PublicAccountFolderInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this PublicAccountFolderInfo to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for PublicAccountFolderInfo
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a CustomUnreadInfo. */
                interface ICustomUnreadInfo {

                    /** CustomUnreadInfo type */
                    type?: (number|null);

                    /** CustomUnreadInfo key */
                    key?: (number|Long|null);

                    /** CustomUnreadInfo unread */
                    unread?: (number|null);

                    /** CustomUnreadInfo status */
                    status?: (number|null);
                }

                /** Represents a CustomUnreadInfo. */
                class CustomUnreadInfo implements ICustomUnreadInfo {

                    /**
                     * Constructs a new CustomUnreadInfo.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.push.pb.ICustomUnreadInfo);

                    /** CustomUnreadInfo type. */
                    public type: number;

                    /** CustomUnreadInfo key. */
                    public key: (number|Long);

                    /** CustomUnreadInfo unread. */
                    public unread: number;

                    /** CustomUnreadInfo status. */
                    public status: number;

                    /**
                     * Creates a new CustomUnreadInfo instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns CustomUnreadInfo instance
                     */
                    public static create(properties?: com.tencent.push.pb.ICustomUnreadInfo): com.tencent.push.pb.CustomUnreadInfo;

                    /**
                     * Encodes the specified CustomUnreadInfo message. Does not implicitly {@link com.tencent.push.pb.CustomUnreadInfo.verify|verify} messages.
                     * @param message CustomUnreadInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.push.pb.ICustomUnreadInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified CustomUnreadInfo message, length delimited. Does not implicitly {@link com.tencent.push.pb.CustomUnreadInfo.verify|verify} messages.
                     * @param message CustomUnreadInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.push.pb.ICustomUnreadInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a CustomUnreadInfo message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns CustomUnreadInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.push.pb.CustomUnreadInfo;

                    /**
                     * Decodes a CustomUnreadInfo message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns CustomUnreadInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.push.pb.CustomUnreadInfo;

                    /**
                     * Verifies a CustomUnreadInfo message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a CustomUnreadInfo message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns CustomUnreadInfo
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.push.pb.CustomUnreadInfo;

                    /**
                     * Creates a plain object from a CustomUnreadInfo message. Also converts values to other types if specified.
                     * @param message CustomUnreadInfo
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.push.pb.CustomUnreadInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this CustomUnreadInfo to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for CustomUnreadInfo
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }
            }
        }
    }
}
