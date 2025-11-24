import * as $protobuf from "@ohos/protobufjs";
import Long from 'long';
$protobuf.util.Long=Long
$protobuf.configure()
/** Namespace tencent. */
export namespace tencent {

    /** Namespace mobileim. */
    namespace mobileim {

        /** Namespace structmsg. */
        namespace structmsg {

            /** SystemMsgActionType enum. */
            enum SystemMsgActionType {
                FRIEND_AGREE = 1,
                FRIEND_AGREE_AND_ADD = 2,
                FRIEND_REJECT = 3,
                FRIEND_IGNORE = 4,
                GROUP_AGREE = 11,
                GROUP_REJECT = 12,
                GROUP_REJECT_AND_BLACKLIST = 13,
                GROUP_IGNORE = 14,
                GROUP_DEL = 15,
                GROUP_FOLLOW = 16
            }

            /** Properties of an AddFrdSNInfo. */
            interface IAddFrdSNInfo {

                /** AddFrdSNInfo uint32NotSeeDynamic */
                uint32NotSeeDynamic?: (number|null);

                /** AddFrdSNInfo uint32SetSn */
                uint32SetSn?: (number|null);
            }

            /** Represents an AddFrdSNInfo. */
            class AddFrdSNInfo implements IAddFrdSNInfo {

                /**
                 * Constructs a new AddFrdSNInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IAddFrdSNInfo);

                /** AddFrdSNInfo uint32NotSeeDynamic. */
                public uint32NotSeeDynamic: number;

                /** AddFrdSNInfo uint32SetSn. */
                public uint32SetSn: number;

                /**
                 * Creates a new AddFrdSNInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns AddFrdSNInfo instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IAddFrdSNInfo): tencent.mobileim.structmsg.AddFrdSNInfo;

                /**
                 * Encodes the specified AddFrdSNInfo message. Does not implicitly {@link tencent.mobileim.structmsg.AddFrdSNInfo.verify|verify} messages.
                 * @param message AddFrdSNInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IAddFrdSNInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified AddFrdSNInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.AddFrdSNInfo.verify|verify} messages.
                 * @param message AddFrdSNInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IAddFrdSNInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an AddFrdSNInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns AddFrdSNInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.AddFrdSNInfo;

                /**
                 * Decodes an AddFrdSNInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns AddFrdSNInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.AddFrdSNInfo;

                /**
                 * Verifies an AddFrdSNInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an AddFrdSNInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns AddFrdSNInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.AddFrdSNInfo;

                /**
                 * Creates a plain object from an AddFrdSNInfo message. Also converts values to other types if specified.
                 * @param message AddFrdSNInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.AddFrdSNInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this AddFrdSNInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for AddFrdSNInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a SystemMsgActionInfo. */
            interface ISystemMsgActionInfo {

                /** SystemMsgActionInfo type */
                type?: (tencent.mobileim.structmsg.SystemMsgActionType|null);

                /** SystemMsgActionInfo groupCode */
                groupCode?: (number|Long|null);

                /** SystemMsgActionInfo sig */
                sig?: (Uint8Array|null);

                /** SystemMsgActionInfo msg */
                msg?: (string|null);

                /** SystemMsgActionInfo groupId */
                groupId?: (number|null);

                /** SystemMsgActionInfo remark */
                remark?: (string|null);

                /** SystemMsgActionInfo blacklist */
                blacklist?: (boolean|null);

                /** SystemMsgActionInfo addFrdSNInfo */
                addFrdSNInfo?: (tencent.mobileim.structmsg.IAddFrdSNInfo|null);

                /** SystemMsgActionInfo uint32ReqMsgType */
                uint32ReqMsgType?: (number|null);
            }

            /** Represents a SystemMsgActionInfo. */
            class SystemMsgActionInfo implements ISystemMsgActionInfo {

                /**
                 * Constructs a new SystemMsgActionInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.ISystemMsgActionInfo);

                /** SystemMsgActionInfo type. */
                public type: tencent.mobileim.structmsg.SystemMsgActionType;

                /** SystemMsgActionInfo groupCode. */
                public groupCode: (number|Long);

                /** SystemMsgActionInfo sig. */
                public sig: Uint8Array;

                /** SystemMsgActionInfo msg. */
                public msg: string;

                /** SystemMsgActionInfo groupId. */
                public groupId: number;

                /** SystemMsgActionInfo remark. */
                public remark: string;

                /** SystemMsgActionInfo blacklist. */
                public blacklist: boolean;

                /** SystemMsgActionInfo addFrdSNInfo. */
                public addFrdSNInfo?: (tencent.mobileim.structmsg.IAddFrdSNInfo|null);

                /** SystemMsgActionInfo uint32ReqMsgType. */
                public uint32ReqMsgType: number;

                /**
                 * Creates a new SystemMsgActionInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SystemMsgActionInfo instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.ISystemMsgActionInfo): tencent.mobileim.structmsg.SystemMsgActionInfo;

                /**
                 * Encodes the specified SystemMsgActionInfo message. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsgActionInfo.verify|verify} messages.
                 * @param message SystemMsgActionInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.ISystemMsgActionInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SystemMsgActionInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsgActionInfo.verify|verify} messages.
                 * @param message SystemMsgActionInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.ISystemMsgActionInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SystemMsgActionInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SystemMsgActionInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.SystemMsgActionInfo;

                /**
                 * Decodes a SystemMsgActionInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SystemMsgActionInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.SystemMsgActionInfo;

                /**
                 * Verifies a SystemMsgActionInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SystemMsgActionInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SystemMsgActionInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.SystemMsgActionInfo;

                /**
                 * Creates a plain object from a SystemMsgActionInfo message. Also converts values to other types if specified.
                 * @param message SystemMsgActionInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.SystemMsgActionInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SystemMsgActionInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SystemMsgActionInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a SystemMsgAction. */
            interface ISystemMsgAction {

                /** SystemMsgAction name */
                name?: (string|null);

                /** SystemMsgAction result */
                result?: (string|null);

                /** SystemMsgAction action */
                action?: (number|null);

                /** SystemMsgAction actionInfo */
                actionInfo?: (tencent.mobileim.structmsg.ISystemMsgActionInfo|null);

                /** SystemMsgAction detailName */
                detailName?: (string|null);
            }

            /** Represents a SystemMsgAction. */
            class SystemMsgAction implements ISystemMsgAction {

                /**
                 * Constructs a new SystemMsgAction.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.ISystemMsgAction);

                /** SystemMsgAction name. */
                public name: string;

                /** SystemMsgAction result. */
                public result: string;

                /** SystemMsgAction action. */
                public action: number;

                /** SystemMsgAction actionInfo. */
                public actionInfo?: (tencent.mobileim.structmsg.ISystemMsgActionInfo|null);

                /** SystemMsgAction detailName. */
                public detailName: string;

                /**
                 * Creates a new SystemMsgAction instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SystemMsgAction instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.ISystemMsgAction): tencent.mobileim.structmsg.SystemMsgAction;

                /**
                 * Encodes the specified SystemMsgAction message. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsgAction.verify|verify} messages.
                 * @param message SystemMsgAction message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.ISystemMsgAction, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SystemMsgAction message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsgAction.verify|verify} messages.
                 * @param message SystemMsgAction message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.ISystemMsgAction, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SystemMsgAction message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.SystemMsgAction;

                /**
                 * Decodes a SystemMsgAction message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.SystemMsgAction;

                /**
                 * Verifies a SystemMsgAction message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SystemMsgAction message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SystemMsgAction
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.SystemMsgAction;

                /**
                 * Creates a plain object from a SystemMsgAction message. Also converts values to other types if specified.
                 * @param message SystemMsgAction
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.SystemMsgAction, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SystemMsgAction to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SystemMsgAction
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** CheckType enum. */
            enum CheckType {
                Check_Default = 1,
                Check_Friend = 2,
                Check_Group = 3,
                Check_Both = 4
            }

            /** StructMsgType enum. */
            enum StructMsgType {
                SYSTEM_MSG_Friend = 1,
                SYSTEM_MSG_GROUP = 2
            }

            /** Properties of a StructMsg. */
            interface IStructMsg {

                /** StructMsg version */
                version?: (number|null);

                /** StructMsg msgType */
                msgType?: (tencent.mobileim.structmsg.StructMsgType|null);

                /** StructMsg msgSeq */
                msgSeq?: (number|Long|null);

                /** StructMsg msgTime */
                msgTime?: (number|Long|null);

                /** StructMsg reqUin */
                reqUin?: (number|Long|null);

                /** StructMsg uint32UnreadFlag */
                uint32UnreadFlag?: (number|null);

                /** StructMsg msg */
                msg?: (tencent.mobileim.structmsg.ISystemMsg|null);
            }

            /** Represents a StructMsg. */
            class StructMsg implements IStructMsg {

                /**
                 * Constructs a new StructMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IStructMsg);

                /** StructMsg version. */
                public version: number;

                /** StructMsg msgType. */
                public msgType: tencent.mobileim.structmsg.StructMsgType;

                /** StructMsg msgSeq. */
                public msgSeq: (number|Long);

                /** StructMsg msgTime. */
                public msgTime: (number|Long);

                /** StructMsg reqUin. */
                public reqUin: (number|Long);

                /** StructMsg uint32UnreadFlag. */
                public uint32UnreadFlag: number;

                /** StructMsg msg. */
                public msg?: (tencent.mobileim.structmsg.ISystemMsg|null);

                /**
                 * Creates a new StructMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns StructMsg instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IStructMsg): tencent.mobileim.structmsg.StructMsg;

                /**
                 * Encodes the specified StructMsg message. Does not implicitly {@link tencent.mobileim.structmsg.StructMsg.verify|verify} messages.
                 * @param message StructMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IStructMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified StructMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.StructMsg.verify|verify} messages.
                 * @param message StructMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IStructMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a StructMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns StructMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.StructMsg;

                /**
                 * Decodes a StructMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns StructMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.StructMsg;

                /**
                 * Verifies a StructMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a StructMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns StructMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.StructMsg;

                /**
                 * Creates a plain object from a StructMsg message. Also converts values to other types if specified.
                 * @param message StructMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.StructMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this StructMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for StructMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a FriendInfo. */
            interface IFriendInfo {

                /** FriendInfo msgJointFriend */
                msgJointFriend?: (string|null);

                /** FriendInfo msgBlacklist */
                msgBlacklist?: (string|null);
            }

            /** Represents a FriendInfo. */
            class FriendInfo implements IFriendInfo {

                /**
                 * Constructs a new FriendInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IFriendInfo);

                /** FriendInfo msgJointFriend. */
                public msgJointFriend: string;

                /** FriendInfo msgBlacklist. */
                public msgBlacklist: string;

                /**
                 * Creates a new FriendInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns FriendInfo instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IFriendInfo): tencent.mobileim.structmsg.FriendInfo;

                /**
                 * Encodes the specified FriendInfo message. Does not implicitly {@link tencent.mobileim.structmsg.FriendInfo.verify|verify} messages.
                 * @param message FriendInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IFriendInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified FriendInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.FriendInfo.verify|verify} messages.
                 * @param message FriendInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IFriendInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a FriendInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns FriendInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.FriendInfo;

                /**
                 * Decodes a FriendInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns FriendInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.FriendInfo;

                /**
                 * Verifies a FriendInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a FriendInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns FriendInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.FriendInfo;

                /**
                 * Creates a plain object from a FriendInfo message. Also converts values to other types if specified.
                 * @param message FriendInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.FriendInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this FriendInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for FriendInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GroupInfo. */
            interface IGroupInfo {

                /** GroupInfo groupAuthType */
                groupAuthType?: (number|null);

                /** GroupInfo displayAction */
                displayAction?: (number|null);

                /** GroupInfo msgAlert */
                msgAlert?: (string|null);

                /** GroupInfo msgDetailAlert */
                msgDetailAlert?: (string|null);

                /** GroupInfo msgOtherAdminDone */
                msgOtherAdminDone?: (string|null);

                /** GroupInfo uint32AppPrivilegeFlag */
                uint32AppPrivilegeFlag?: (number|null);
            }

            /** Represents a GroupInfo. */
            class GroupInfo implements IGroupInfo {

                /**
                 * Constructs a new GroupInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IGroupInfo);

                /** GroupInfo groupAuthType. */
                public groupAuthType: number;

                /** GroupInfo displayAction. */
                public displayAction: number;

                /** GroupInfo msgAlert. */
                public msgAlert: string;

                /** GroupInfo msgDetailAlert. */
                public msgDetailAlert: string;

                /** GroupInfo msgOtherAdminDone. */
                public msgOtherAdminDone: string;

                /** GroupInfo uint32AppPrivilegeFlag. */
                public uint32AppPrivilegeFlag: number;

                /**
                 * Creates a new GroupInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GroupInfo instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IGroupInfo): tencent.mobileim.structmsg.GroupInfo;

                /**
                 * Encodes the specified GroupInfo message. Does not implicitly {@link tencent.mobileim.structmsg.GroupInfo.verify|verify} messages.
                 * @param message GroupInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IGroupInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GroupInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.GroupInfo.verify|verify} messages.
                 * @param message GroupInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IGroupInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GroupInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GroupInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.GroupInfo;

                /**
                 * Decodes a GroupInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GroupInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.GroupInfo;

                /**
                 * Verifies a GroupInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GroupInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GroupInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.GroupInfo;

                /**
                 * Creates a plain object from a GroupInfo message. Also converts values to other types if specified.
                 * @param message GroupInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.GroupInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GroupInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GroupInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a MsgInviteExt. */
            interface IMsgInviteExt {

                /** MsgInviteExt uint32SrcType */
                uint32SrcType?: (number|null);

                /** MsgInviteExt uint64SrcCode */
                uint64SrcCode?: (number|Long|null);

                /** MsgInviteExt uint32WaitState */
                uint32WaitState?: (number|null);
            }

            /** Represents a MsgInviteExt. */
            class MsgInviteExt implements IMsgInviteExt {

                /**
                 * Constructs a new MsgInviteExt.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IMsgInviteExt);

                /** MsgInviteExt uint32SrcType. */
                public uint32SrcType: number;

                /** MsgInviteExt uint64SrcCode. */
                public uint64SrcCode: (number|Long);

                /** MsgInviteExt uint32WaitState. */
                public uint32WaitState: number;

                /**
                 * Creates a new MsgInviteExt instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns MsgInviteExt instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IMsgInviteExt): tencent.mobileim.structmsg.MsgInviteExt;

                /**
                 * Encodes the specified MsgInviteExt message. Does not implicitly {@link tencent.mobileim.structmsg.MsgInviteExt.verify|verify} messages.
                 * @param message MsgInviteExt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IMsgInviteExt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified MsgInviteExt message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.MsgInviteExt.verify|verify} messages.
                 * @param message MsgInviteExt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IMsgInviteExt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a MsgInviteExt message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns MsgInviteExt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.MsgInviteExt;

                /**
                 * Decodes a MsgInviteExt message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns MsgInviteExt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.MsgInviteExt;

                /**
                 * Verifies a MsgInviteExt message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a MsgInviteExt message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns MsgInviteExt
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.MsgInviteExt;

                /**
                 * Creates a plain object from a MsgInviteExt message. Also converts values to other types if specified.
                 * @param message MsgInviteExt
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.MsgInviteExt, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this MsgInviteExt to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for MsgInviteExt
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a MsgPayGroupExt. */
            interface IMsgPayGroupExt {

                /** MsgPayGroupExt uint64JoinGrpTime */
                uint64JoinGrpTime?: (number|Long|null);

                /** MsgPayGroupExt uint64QuitGrpTime */
                uint64QuitGrpTime?: (number|Long|null);
            }

            /** Represents a MsgPayGroupExt. */
            class MsgPayGroupExt implements IMsgPayGroupExt {

                /**
                 * Constructs a new MsgPayGroupExt.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IMsgPayGroupExt);

                /** MsgPayGroupExt uint64JoinGrpTime. */
                public uint64JoinGrpTime: (number|Long);

                /** MsgPayGroupExt uint64QuitGrpTime. */
                public uint64QuitGrpTime: (number|Long);

                /**
                 * Creates a new MsgPayGroupExt instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns MsgPayGroupExt instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IMsgPayGroupExt): tencent.mobileim.structmsg.MsgPayGroupExt;

                /**
                 * Encodes the specified MsgPayGroupExt message. Does not implicitly {@link tencent.mobileim.structmsg.MsgPayGroupExt.verify|verify} messages.
                 * @param message MsgPayGroupExt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IMsgPayGroupExt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified MsgPayGroupExt message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.MsgPayGroupExt.verify|verify} messages.
                 * @param message MsgPayGroupExt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IMsgPayGroupExt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a MsgPayGroupExt message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns MsgPayGroupExt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.MsgPayGroupExt;

                /**
                 * Decodes a MsgPayGroupExt message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns MsgPayGroupExt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.MsgPayGroupExt;

                /**
                 * Verifies a MsgPayGroupExt message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a MsgPayGroupExt message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns MsgPayGroupExt
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.MsgPayGroupExt;

                /**
                 * Creates a plain object from a MsgPayGroupExt message. Also converts values to other types if specified.
                 * @param message MsgPayGroupExt
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.MsgPayGroupExt, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this MsgPayGroupExt to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for MsgPayGroupExt
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a SystemMsg. */
            interface ISystemMsg {

                /** SystemMsg subType */
                subType?: (number|null);

                /** SystemMsg msgTitle */
                msgTitle?: (string|null);

                /** SystemMsg msgDescribe */
                msgDescribe?: (string|null);

                /** SystemMsg msgAdditional */
                msgAdditional?: (string|null);

                /** SystemMsg msgSource */
                msgSource?: (string|null);

                /** SystemMsg msgDecided */
                msgDecided?: (string|null);

                /** SystemMsg srcId */
                srcId?: (number|null);

                /** SystemMsg subSrcId */
                subSrcId?: (number|null);

                /** SystemMsg actions */
                actions?: (tencent.mobileim.structmsg.ISystemMsgAction[]|null);

                /** SystemMsg groupCode */
                groupCode?: (number|Long|null);

                /** SystemMsg actionUin */
                actionUin?: (number|Long|null);

                /** SystemMsg groupMsgType */
                groupMsgType?: (number|null);

                /** SystemMsg groupInviterRole */
                groupInviterRole?: (number|null);

                /** SystemMsg friendInfo */
                friendInfo?: (tencent.mobileim.structmsg.IFriendInfo|null);

                /** SystemMsg groupInfo */
                groupInfo?: (tencent.mobileim.structmsg.IGroupInfo|null);

                /** SystemMsg actorUin */
                actorUin?: (number|Long|null);

                /** SystemMsg msgActorDescribe */
                msgActorDescribe?: (string|null);

                /** SystemMsg msgAdditionalList */
                msgAdditionalList?: (string|null);

                /** SystemMsg relation */
                relation?: (number|null);

                /** SystemMsg reqsubtype */
                reqsubtype?: (number|null);

                /** SystemMsg cloneUin */
                cloneUin?: (number|Long|null);

                /** SystemMsg uint64DiscussUin */
                uint64DiscussUin?: (number|Long|null);

                /** SystemMsg uint64EimGroupId */
                uint64EimGroupId?: (number|Long|null);

                /** SystemMsg msgInviteExtinfo */
                msgInviteExtinfo?: (tencent.mobileim.structmsg.IMsgInviteExt|null);

                /** SystemMsg msgPayGroupExtinfo */
                msgPayGroupExtinfo?: (tencent.mobileim.structmsg.IMsgPayGroupExt|null);

                /** SystemMsg uint32SourceFlag */
                uint32SourceFlag?: (number|null);

                /** SystemMsg bytesGameNick */
                bytesGameNick?: (Uint8Array|null);

                /** SystemMsg bytesGameMsg */
                bytesGameMsg?: (Uint8Array|null);

                /** SystemMsg uint32GroupFlagext3 */
                uint32GroupFlagext3?: (number|null);

                /** SystemMsg uint64GroupOwnerUin */
                uint64GroupOwnerUin?: (number|Long|null);

                /** SystemMsg uint32DoubtFlag */
                uint32DoubtFlag?: (number|null);

                /** SystemMsg bytesWarningTips */
                bytesWarningTips?: (Uint8Array|null);

                /** SystemMsg bytesNameMore */
                bytesNameMore?: (Uint8Array|null);

                /** SystemMsg bytesAddtion */
                bytesAddtion?: (Uint8Array|null);

                /** SystemMsg bytesTransparentGroupNotify */
                bytesTransparentGroupNotify?: (Uint8Array|null);

                /** SystemMsg reqUinFaceid */
                reqUinFaceid?: (number|null);

                /** SystemMsg reqUinNick */
                reqUinNick?: (string|null);

                /** SystemMsg groupName */
                groupName?: (string|null);

                /** SystemMsg actionUinNick */
                actionUinNick?: (string|null);

                /** SystemMsg msgQna */
                msgQna?: (string|null);

                /** SystemMsg msgDetail */
                msgDetail?: (string|null);

                /** SystemMsg groupExtFlag */
                groupExtFlag?: (number|null);

                /** SystemMsg actorUinNick */
                actorUinNick?: (string|null);

                /** SystemMsg picUrl */
                picUrl?: (Uint8Array|null);

                /** SystemMsg cloneUinNick */
                cloneUinNick?: (string|null);

                /** SystemMsg reqUinBusinessCard */
                reqUinBusinessCard?: (Uint8Array|null);

                /** SystemMsg eimGroupIdName */
                eimGroupIdName?: (Uint8Array|null);

                /** SystemMsg reqUinPreRemark */
                reqUinPreRemark?: (Uint8Array|null);

                /** SystemMsg actionUinQqNick */
                actionUinQqNick?: (Uint8Array|null);

                /** SystemMsg actionUinRemark */
                actionUinRemark?: (Uint8Array|null);

                /** SystemMsg reqUinGender */
                reqUinGender?: (number|null);

                /** SystemMsg reqUinAge */
                reqUinAge?: (number|null);

                /** SystemMsg uint32C2cInviteJoinGroupFlag */
                uint32C2cInviteJoinGroupFlag?: (number|null);

                /** SystemMsg cardSwitch */
                cardSwitch?: (number|null);

                /** SystemMsg bytesSourceDesc */
                bytesSourceDesc?: (Uint8Array|null);

                /** SystemMsg uid */
                uid?: (string|null);

                /** SystemMsg bytesGroupTransInfo */
                bytesGroupTransInfo?: (Uint8Array|null);
            }

            /** Represents a SystemMsg. */
            class SystemMsg implements ISystemMsg {

                /**
                 * Constructs a new SystemMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.ISystemMsg);

                /** SystemMsg subType. */
                public subType: number;

                /** SystemMsg msgTitle. */
                public msgTitle: string;

                /** SystemMsg msgDescribe. */
                public msgDescribe: string;

                /** SystemMsg msgAdditional. */
                public msgAdditional: string;

                /** SystemMsg msgSource. */
                public msgSource: string;

                /** SystemMsg msgDecided. */
                public msgDecided: string;

                /** SystemMsg srcId. */
                public srcId: number;

                /** SystemMsg subSrcId. */
                public subSrcId: number;

                /** SystemMsg actions. */
                public actions: tencent.mobileim.structmsg.ISystemMsgAction[];

                /** SystemMsg groupCode. */
                public groupCode: (number|Long);

                /** SystemMsg actionUin. */
                public actionUin: (number|Long);

                /** SystemMsg groupMsgType. */
                public groupMsgType: number;

                /** SystemMsg groupInviterRole. */
                public groupInviterRole: number;

                /** SystemMsg friendInfo. */
                public friendInfo?: (tencent.mobileim.structmsg.IFriendInfo|null);

                /** SystemMsg groupInfo. */
                public groupInfo?: (tencent.mobileim.structmsg.IGroupInfo|null);

                /** SystemMsg actorUin. */
                public actorUin: (number|Long);

                /** SystemMsg msgActorDescribe. */
                public msgActorDescribe: string;

                /** SystemMsg msgAdditionalList. */
                public msgAdditionalList: string;

                /** SystemMsg relation. */
                public relation: number;

                /** SystemMsg reqsubtype. */
                public reqsubtype: number;

                /** SystemMsg cloneUin. */
                public cloneUin: (number|Long);

                /** SystemMsg uint64DiscussUin. */
                public uint64DiscussUin: (number|Long);

                /** SystemMsg uint64EimGroupId. */
                public uint64EimGroupId: (number|Long);

                /** SystemMsg msgInviteExtinfo. */
                public msgInviteExtinfo?: (tencent.mobileim.structmsg.IMsgInviteExt|null);

                /** SystemMsg msgPayGroupExtinfo. */
                public msgPayGroupExtinfo?: (tencent.mobileim.structmsg.IMsgPayGroupExt|null);

                /** SystemMsg uint32SourceFlag. */
                public uint32SourceFlag: number;

                /** SystemMsg bytesGameNick. */
                public bytesGameNick: Uint8Array;

                /** SystemMsg bytesGameMsg. */
                public bytesGameMsg: Uint8Array;

                /** SystemMsg uint32GroupFlagext3. */
                public uint32GroupFlagext3: number;

                /** SystemMsg uint64GroupOwnerUin. */
                public uint64GroupOwnerUin: (number|Long);

                /** SystemMsg uint32DoubtFlag. */
                public uint32DoubtFlag: number;

                /** SystemMsg bytesWarningTips. */
                public bytesWarningTips: Uint8Array;

                /** SystemMsg bytesNameMore. */
                public bytesNameMore: Uint8Array;

                /** SystemMsg bytesAddtion. */
                public bytesAddtion: Uint8Array;

                /** SystemMsg bytesTransparentGroupNotify. */
                public bytesTransparentGroupNotify: Uint8Array;

                /** SystemMsg reqUinFaceid. */
                public reqUinFaceid: number;

                /** SystemMsg reqUinNick. */
                public reqUinNick: string;

                /** SystemMsg groupName. */
                public groupName: string;

                /** SystemMsg actionUinNick. */
                public actionUinNick: string;

                /** SystemMsg msgQna. */
                public msgQna: string;

                /** SystemMsg msgDetail. */
                public msgDetail: string;

                /** SystemMsg groupExtFlag. */
                public groupExtFlag: number;

                /** SystemMsg actorUinNick. */
                public actorUinNick: string;

                /** SystemMsg picUrl. */
                public picUrl: Uint8Array;

                /** SystemMsg cloneUinNick. */
                public cloneUinNick: string;

                /** SystemMsg reqUinBusinessCard. */
                public reqUinBusinessCard: Uint8Array;

                /** SystemMsg eimGroupIdName. */
                public eimGroupIdName: Uint8Array;

                /** SystemMsg reqUinPreRemark. */
                public reqUinPreRemark: Uint8Array;

                /** SystemMsg actionUinQqNick. */
                public actionUinQqNick: Uint8Array;

                /** SystemMsg actionUinRemark. */
                public actionUinRemark: Uint8Array;

                /** SystemMsg reqUinGender. */
                public reqUinGender: number;

                /** SystemMsg reqUinAge. */
                public reqUinAge: number;

                /** SystemMsg uint32C2cInviteJoinGroupFlag. */
                public uint32C2cInviteJoinGroupFlag: number;

                /** SystemMsg cardSwitch. */
                public cardSwitch: number;

                /** SystemMsg bytesSourceDesc. */
                public bytesSourceDesc: Uint8Array;

                /** SystemMsg uid. */
                public uid: string;

                /** SystemMsg bytesGroupTransInfo. */
                public bytesGroupTransInfo: Uint8Array;

                /**
                 * Creates a new SystemMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SystemMsg instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.ISystemMsg): tencent.mobileim.structmsg.SystemMsg;

                /**
                 * Encodes the specified SystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsg.verify|verify} messages.
                 * @param message SystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.ISystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsg.verify|verify} messages.
                 * @param message SystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.ISystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SystemMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.SystemMsg;

                /**
                 * Decodes a SystemMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.SystemMsg;

                /**
                 * Verifies a SystemMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SystemMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.SystemMsg;

                /**
                 * Creates a plain object from a SystemMsg message. Also converts values to other types if specified.
                 * @param message SystemMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.SystemMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SystemMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SystemMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RspHead. */
            interface IRspHead {

                /** RspHead result */
                result?: (number|null);

                /** RspHead msgFail */
                msgFail?: (string|null);
            }

            /** Represents a RspHead. */
            class RspHead implements IRspHead {

                /**
                 * Constructs a new RspHead.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IRspHead);

                /** RspHead result. */
                public result: number;

                /** RspHead msgFail. */
                public msgFail: string;

                /**
                 * Creates a new RspHead instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RspHead instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IRspHead): tencent.mobileim.structmsg.RspHead;

                /**
                 * Encodes the specified RspHead message. Does not implicitly {@link tencent.mobileim.structmsg.RspHead.verify|verify} messages.
                 * @param message RspHead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IRspHead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RspHead message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspHead.verify|verify} messages.
                 * @param message RspHead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IRspHead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RspHead message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RspHead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.RspHead;

                /**
                 * Decodes a RspHead message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RspHead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.RspHead;

                /**
                 * Verifies a RspHead message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RspHead message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RspHead
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.RspHead;

                /**
                 * Creates a plain object from a RspHead message. Also converts values to other types if specified.
                 * @param message RspHead
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.RspHead, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RspHead to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RspHead
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ReqSystemMsg. */
            interface IReqSystemMsg {

                /** ReqSystemMsg msgNum */
                msgNum?: (number|null);

                /** ReqSystemMsg latestFriendSeq */
                latestFriendSeq?: (number|Long|null);

                /** ReqSystemMsg latestGroupSeq */
                latestGroupSeq?: (number|Long|null);

                /** ReqSystemMsg version */
                version?: (number|null);

                /** ReqSystemMsg language */
                language?: (number|null);
            }

            /** Represents a ReqSystemMsg. */
            class ReqSystemMsg implements IReqSystemMsg {

                /**
                 * Constructs a new ReqSystemMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IReqSystemMsg);

                /** ReqSystemMsg msgNum. */
                public msgNum: number;

                /** ReqSystemMsg latestFriendSeq. */
                public latestFriendSeq: (number|Long);

                /** ReqSystemMsg latestGroupSeq. */
                public latestGroupSeq: (number|Long);

                /** ReqSystemMsg version. */
                public version: number;

                /** ReqSystemMsg language. */
                public language: number;

                /**
                 * Creates a new ReqSystemMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ReqSystemMsg instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IReqSystemMsg): tencent.mobileim.structmsg.ReqSystemMsg;

                /**
                 * Encodes the specified ReqSystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsg.verify|verify} messages.
                 * @param message ReqSystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IReqSystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ReqSystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsg.verify|verify} messages.
                 * @param message ReqSystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IReqSystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ReqSystemMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ReqSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.ReqSystemMsg;

                /**
                 * Decodes a ReqSystemMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ReqSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.ReqSystemMsg;

                /**
                 * Verifies a ReqSystemMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ReqSystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ReqSystemMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.ReqSystemMsg;

                /**
                 * Creates a plain object from a ReqSystemMsg message. Also converts values to other types if specified.
                 * @param message ReqSystemMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.ReqSystemMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ReqSystemMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ReqSystemMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RspSystemMsg. */
            interface IRspSystemMsg {

                /** RspSystemMsg head */
                head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspSystemMsg msgs */
                msgs?: (tencent.mobileim.structmsg.IStructMsg[]|null);

                /** RspSystemMsg unreadCount */
                unreadCount?: (number|null);

                /** RspSystemMsg latestFriendSeq */
                latestFriendSeq?: (number|Long|null);

                /** RspSystemMsg latestGroupSeq */
                latestGroupSeq?: (number|Long|null);

                /** RspSystemMsg followingFriendSeq */
                followingFriendSeq?: (number|Long|null);

                /** RspSystemMsg followingGroupSeq */
                followingGroupSeq?: (number|Long|null);

                /** RspSystemMsg msgDisplay */
                msgDisplay?: (string|null);
            }

            /** Represents a RspSystemMsg. */
            class RspSystemMsg implements IRspSystemMsg {

                /**
                 * Constructs a new RspSystemMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IRspSystemMsg);

                /** RspSystemMsg head. */
                public head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspSystemMsg msgs. */
                public msgs: tencent.mobileim.structmsg.IStructMsg[];

                /** RspSystemMsg unreadCount. */
                public unreadCount: number;

                /** RspSystemMsg latestFriendSeq. */
                public latestFriendSeq: (number|Long);

                /** RspSystemMsg latestGroupSeq. */
                public latestGroupSeq: (number|Long);

                /** RspSystemMsg followingFriendSeq. */
                public followingFriendSeq: (number|Long);

                /** RspSystemMsg followingGroupSeq. */
                public followingGroupSeq: (number|Long);

                /** RspSystemMsg msgDisplay. */
                public msgDisplay: string;

                /**
                 * Creates a new RspSystemMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RspSystemMsg instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IRspSystemMsg): tencent.mobileim.structmsg.RspSystemMsg;

                /**
                 * Encodes the specified RspSystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsg.verify|verify} messages.
                 * @param message RspSystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IRspSystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RspSystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsg.verify|verify} messages.
                 * @param message RspSystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IRspSystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RspSystemMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RspSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.RspSystemMsg;

                /**
                 * Decodes a RspSystemMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RspSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.RspSystemMsg;

                /**
                 * Verifies a RspSystemMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RspSystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RspSystemMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.RspSystemMsg;

                /**
                 * Creates a plain object from a RspSystemMsg message. Also converts values to other types if specified.
                 * @param message RspSystemMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.RspSystemMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RspSystemMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RspSystemMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a FlagInfo. */
            interface IFlagInfo {

                /** FlagInfo GrpMsg_Kick_Admin */
                GrpMsg_Kick_Admin?: (number|null);

                /** FlagInfo GrpMsg_HiddenGrp */
                GrpMsg_HiddenGrp?: (number|null);

                /** FlagInfo GrpMsg_WordingDown */
                GrpMsg_WordingDown?: (number|null);

                /** FlagInfo FrdMsg_GetBusiCard */
                FrdMsg_GetBusiCard?: (number|null);

                /** FlagInfo GrpMsg_GetOfficialAccount */
                GrpMsg_GetOfficialAccount?: (number|null);

                /** FlagInfo GrpMsg_GetPayInGroup */
                GrpMsg_GetPayInGroup?: (number|null);

                /** FlagInfo FrdMsg_Discuss2ManyChat */
                FrdMsg_Discuss2ManyChat?: (number|null);

                /** FlagInfo GrpMsg_NotAllowJoinGrp_InviteNotFrd */
                GrpMsg_NotAllowJoinGrp_InviteNotFrd?: (number|null);

                /** FlagInfo FrdMsg_NeedWaitingMsg */
                FrdMsg_NeedWaitingMsg?: (number|null);

                /** FlagInfo FrdMsgUint32NeedAllUnreadMsg */
                FrdMsgUint32NeedAllUnreadMsg?: (number|null);

                /** FlagInfo GrpMsg_NeedAutoAdminWording */
                GrpMsg_NeedAutoAdminWording?: (number|null);

                /** FlagInfo GrpMsgGetTransferGroupMsgFlag */
                GrpMsgGetTransferGroupMsgFlag?: (number|null);

                /** FlagInfo GrpMsgGetQuitPayGroupMsgFlag */
                GrpMsgGetQuitPayGroupMsgFlag?: (number|null);

                /** FlagInfo GrpMsgSupportInviteAutoJoin */
                GrpMsgSupportInviteAutoJoin?: (number|null);

                /** FlagInfo GrpMsgMaskInviteAutoJoin */
                GrpMsgMaskInviteAutoJoin?: (number|null);

                /** FlagInfo GrpMsg_GetDisbandedByAdmin */
                GrpMsg_GetDisbandedByAdmin?: (number|null);

                /** FlagInfo GrpMsg_GetC2cInviteJoinGroup */
                GrpMsg_GetC2cInviteJoinGroup?: (number|null);
            }

            /** Represents a FlagInfo. */
            class FlagInfo implements IFlagInfo {

                /**
                 * Constructs a new FlagInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IFlagInfo);

                /** FlagInfo GrpMsg_Kick_Admin. */
                public GrpMsg_Kick_Admin: number;

                /** FlagInfo GrpMsg_HiddenGrp. */
                public GrpMsg_HiddenGrp: number;

                /** FlagInfo GrpMsg_WordingDown. */
                public GrpMsg_WordingDown: number;

                /** FlagInfo FrdMsg_GetBusiCard. */
                public FrdMsg_GetBusiCard: number;

                /** FlagInfo GrpMsg_GetOfficialAccount. */
                public GrpMsg_GetOfficialAccount: number;

                /** FlagInfo GrpMsg_GetPayInGroup. */
                public GrpMsg_GetPayInGroup: number;

                /** FlagInfo FrdMsg_Discuss2ManyChat. */
                public FrdMsg_Discuss2ManyChat: number;

                /** FlagInfo GrpMsg_NotAllowJoinGrp_InviteNotFrd. */
                public GrpMsg_NotAllowJoinGrp_InviteNotFrd: number;

                /** FlagInfo FrdMsg_NeedWaitingMsg. */
                public FrdMsg_NeedWaitingMsg: number;

                /** FlagInfo FrdMsgUint32NeedAllUnreadMsg. */
                public FrdMsgUint32NeedAllUnreadMsg: number;

                /** FlagInfo GrpMsg_NeedAutoAdminWording. */
                public GrpMsg_NeedAutoAdminWording: number;

                /** FlagInfo GrpMsgGetTransferGroupMsgFlag. */
                public GrpMsgGetTransferGroupMsgFlag: number;

                /** FlagInfo GrpMsgGetQuitPayGroupMsgFlag. */
                public GrpMsgGetQuitPayGroupMsgFlag: number;

                /** FlagInfo GrpMsgSupportInviteAutoJoin. */
                public GrpMsgSupportInviteAutoJoin: number;

                /** FlagInfo GrpMsgMaskInviteAutoJoin. */
                public GrpMsgMaskInviteAutoJoin: number;

                /** FlagInfo GrpMsg_GetDisbandedByAdmin. */
                public GrpMsg_GetDisbandedByAdmin: number;

                /** FlagInfo GrpMsg_GetC2cInviteJoinGroup. */
                public GrpMsg_GetC2cInviteJoinGroup: number;

                /**
                 * Creates a new FlagInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns FlagInfo instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IFlagInfo): tencent.mobileim.structmsg.FlagInfo;

                /**
                 * Encodes the specified FlagInfo message. Does not implicitly {@link tencent.mobileim.structmsg.FlagInfo.verify|verify} messages.
                 * @param message FlagInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IFlagInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified FlagInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.FlagInfo.verify|verify} messages.
                 * @param message FlagInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IFlagInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a FlagInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns FlagInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.FlagInfo;

                /**
                 * Decodes a FlagInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns FlagInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.FlagInfo;

                /**
                 * Verifies a FlagInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a FlagInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns FlagInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.FlagInfo;

                /**
                 * Creates a plain object from a FlagInfo message. Also converts values to other types if specified.
                 * @param message FlagInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.FlagInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this FlagInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for FlagInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ReqSystemMsgNew. */
            interface IReqSystemMsgNew {

                /** ReqSystemMsgNew msgNum */
                msgNum?: (number|null);

                /** ReqSystemMsgNew latestFriendSeq */
                latestFriendSeq?: (number|Long|null);

                /** ReqSystemMsgNew latestGroupSeq */
                latestGroupSeq?: (number|Long|null);

                /** ReqSystemMsgNew version */
                version?: (number|null);

                /** ReqSystemMsgNew checktype */
                checktype?: (tencent.mobileim.structmsg.CheckType|null);

                /** ReqSystemMsgNew flag */
                flag?: (tencent.mobileim.structmsg.IFlagInfo|null);

                /** ReqSystemMsgNew language */
                language?: (number|null);

                /** ReqSystemMsgNew isGetFrdRibbon */
                isGetFrdRibbon?: (boolean|null);

                /** ReqSystemMsgNew isGetGrpRibbon */
                isGetGrpRibbon?: (boolean|null);

                /** ReqSystemMsgNew friendMsgTypeFlag */
                friendMsgTypeFlag?: (number|Long|null);

                /** ReqSystemMsgNew uint32ReqMsgType */
                uint32ReqMsgType?: (number|null);

                /** ReqSystemMsgNew uint32NeedUid */
                uint32NeedUid?: (number|null);
            }

            /** Represents a ReqSystemMsgNew. */
            class ReqSystemMsgNew implements IReqSystemMsgNew {

                /**
                 * Constructs a new ReqSystemMsgNew.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IReqSystemMsgNew);

                /** ReqSystemMsgNew msgNum. */
                public msgNum: number;

                /** ReqSystemMsgNew latestFriendSeq. */
                public latestFriendSeq: (number|Long);

                /** ReqSystemMsgNew latestGroupSeq. */
                public latestGroupSeq: (number|Long);

                /** ReqSystemMsgNew version. */
                public version: number;

                /** ReqSystemMsgNew checktype. */
                public checktype: tencent.mobileim.structmsg.CheckType;

                /** ReqSystemMsgNew flag. */
                public flag?: (tencent.mobileim.structmsg.IFlagInfo|null);

                /** ReqSystemMsgNew language. */
                public language: number;

                /** ReqSystemMsgNew isGetFrdRibbon. */
                public isGetFrdRibbon: boolean;

                /** ReqSystemMsgNew isGetGrpRibbon. */
                public isGetGrpRibbon: boolean;

                /** ReqSystemMsgNew friendMsgTypeFlag. */
                public friendMsgTypeFlag: (number|Long);

                /** ReqSystemMsgNew uint32ReqMsgType. */
                public uint32ReqMsgType: number;

                /** ReqSystemMsgNew uint32NeedUid. */
                public uint32NeedUid: number;

                /**
                 * Creates a new ReqSystemMsgNew instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ReqSystemMsgNew instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IReqSystemMsgNew): tencent.mobileim.structmsg.ReqSystemMsgNew;

                /**
                 * Encodes the specified ReqSystemMsgNew message. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgNew.verify|verify} messages.
                 * @param message ReqSystemMsgNew message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IReqSystemMsgNew, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ReqSystemMsgNew message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgNew.verify|verify} messages.
                 * @param message ReqSystemMsgNew message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IReqSystemMsgNew, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ReqSystemMsgNew message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ReqSystemMsgNew
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.ReqSystemMsgNew;

                /**
                 * Decodes a ReqSystemMsgNew message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ReqSystemMsgNew
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.ReqSystemMsgNew;

                /**
                 * Verifies a ReqSystemMsgNew message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ReqSystemMsgNew message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ReqSystemMsgNew
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.ReqSystemMsgNew;

                /**
                 * Creates a plain object from a ReqSystemMsgNew message. Also converts values to other types if specified.
                 * @param message ReqSystemMsgNew
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.ReqSystemMsgNew, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ReqSystemMsgNew to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ReqSystemMsgNew
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RspSystemMsgNew. */
            interface IRspSystemMsgNew {

                /** RspSystemMsgNew head */
                head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspSystemMsgNew unreadFriendCount */
                unreadFriendCount?: (number|null);

                /** RspSystemMsgNew unreadGroupCount */
                unreadGroupCount?: (number|null);

                /** RspSystemMsgNew latestFriendSeq */
                latestFriendSeq?: (number|Long|null);

                /** RspSystemMsgNew latestGroupSeq */
                latestGroupSeq?: (number|Long|null);

                /** RspSystemMsgNew followingFriendSeq */
                followingFriendSeq?: (number|Long|null);

                /** RspSystemMsgNew followingGroupSeq */
                followingGroupSeq?: (number|Long|null);

                /** RspSystemMsgNew friendmsgs */
                friendmsgs?: (tencent.mobileim.structmsg.IStructMsg[]|null);

                /** RspSystemMsgNew groupmsgs */
                groupmsgs?: (tencent.mobileim.structmsg.IStructMsg[]|null);

                /** RspSystemMsgNew msgRibbonFriend */
                msgRibbonFriend?: (tencent.mobileim.structmsg.IStructMsg|null);

                /** RspSystemMsgNew msgRibbonGroup */
                msgRibbonGroup?: (tencent.mobileim.structmsg.IStructMsg|null);

                /** RspSystemMsgNew msgDisplay */
                msgDisplay?: (string|null);

                /** RspSystemMsgNew grpMsgDisplay */
                grpMsgDisplay?: (string|null);

                /** RspSystemMsgNew uint32Over */
                uint32Over?: (number|null);

                /** RspSystemMsgNew checktype */
                checktype?: (tencent.mobileim.structmsg.CheckType|null);

                /** RspSystemMsgNew bytesGameNick */
                bytesGameNick?: (string|null);

                /** RspSystemMsgNew bytesUndecidForQim */
                bytesUndecidForQim?: (Uint8Array|null);

                /** RspSystemMsgNew uint32UnReadCount3 */
                uint32UnReadCount3?: (number|null);

                /** RspSystemMsgNew uint32HasSuspiciousFlag */
                uint32HasSuspiciousFlag?: (number|null);
            }

            /** Represents a RspSystemMsgNew. */
            class RspSystemMsgNew implements IRspSystemMsgNew {

                /**
                 * Constructs a new RspSystemMsgNew.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IRspSystemMsgNew);

                /** RspSystemMsgNew head. */
                public head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspSystemMsgNew unreadFriendCount. */
                public unreadFriendCount: number;

                /** RspSystemMsgNew unreadGroupCount. */
                public unreadGroupCount: number;

                /** RspSystemMsgNew latestFriendSeq. */
                public latestFriendSeq: (number|Long);

                /** RspSystemMsgNew latestGroupSeq. */
                public latestGroupSeq: (number|Long);

                /** RspSystemMsgNew followingFriendSeq. */
                public followingFriendSeq: (number|Long);

                /** RspSystemMsgNew followingGroupSeq. */
                public followingGroupSeq: (number|Long);

                /** RspSystemMsgNew friendmsgs. */
                public friendmsgs: tencent.mobileim.structmsg.IStructMsg[];

                /** RspSystemMsgNew groupmsgs. */
                public groupmsgs: tencent.mobileim.structmsg.IStructMsg[];

                /** RspSystemMsgNew msgRibbonFriend. */
                public msgRibbonFriend?: (tencent.mobileim.structmsg.IStructMsg|null);

                /** RspSystemMsgNew msgRibbonGroup. */
                public msgRibbonGroup?: (tencent.mobileim.structmsg.IStructMsg|null);

                /** RspSystemMsgNew msgDisplay. */
                public msgDisplay: string;

                /** RspSystemMsgNew grpMsgDisplay. */
                public grpMsgDisplay: string;

                /** RspSystemMsgNew uint32Over. */
                public uint32Over: number;

                /** RspSystemMsgNew checktype. */
                public checktype: tencent.mobileim.structmsg.CheckType;

                /** RspSystemMsgNew bytesGameNick. */
                public bytesGameNick: string;

                /** RspSystemMsgNew bytesUndecidForQim. */
                public bytesUndecidForQim: Uint8Array;

                /** RspSystemMsgNew uint32UnReadCount3. */
                public uint32UnReadCount3: number;

                /** RspSystemMsgNew uint32HasSuspiciousFlag. */
                public uint32HasSuspiciousFlag: number;

                /**
                 * Creates a new RspSystemMsgNew instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RspSystemMsgNew instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IRspSystemMsgNew): tencent.mobileim.structmsg.RspSystemMsgNew;

                /**
                 * Encodes the specified RspSystemMsgNew message. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgNew.verify|verify} messages.
                 * @param message RspSystemMsgNew message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IRspSystemMsgNew, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RspSystemMsgNew message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgNew.verify|verify} messages.
                 * @param message RspSystemMsgNew message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IRspSystemMsgNew, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RspSystemMsgNew message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RspSystemMsgNew
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.RspSystemMsgNew;

                /**
                 * Decodes a RspSystemMsgNew message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RspSystemMsgNew
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.RspSystemMsgNew;

                /**
                 * Verifies a RspSystemMsgNew message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RspSystemMsgNew message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RspSystemMsgNew
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.RspSystemMsgNew;

                /**
                 * Creates a plain object from a RspSystemMsgNew message. Also converts values to other types if specified.
                 * @param message RspSystemMsgNew
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.RspSystemMsgNew, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RspSystemMsgNew to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RspSystemMsgNew
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ReqNextSystemMsg. */
            interface IReqNextSystemMsg {

                /** ReqNextSystemMsg msgNum */
                msgNum?: (number|null);

                /** ReqNextSystemMsg followingFriendSeq */
                followingFriendSeq?: (number|Long|null);

                /** ReqNextSystemMsg followingGroupSeq */
                followingGroupSeq?: (number|Long|null);

                /** ReqNextSystemMsg checktype */
                checktype?: (tencent.mobileim.structmsg.CheckType|null);

                /** ReqNextSystemMsg flag */
                flag?: (tencent.mobileim.structmsg.IFlagInfo|null);

                /** ReqNextSystemMsg language */
                language?: (number|null);

                /** ReqNextSystemMsg version */
                version?: (number|null);

                /** ReqNextSystemMsg friendMsgTypeFlag */
                friendMsgTypeFlag?: (number|Long|null);

                /** ReqNextSystemMsg uint32ReqMsgType */
                uint32ReqMsgType?: (number|null);

                /** ReqNextSystemMsg uint32NeedUid */
                uint32NeedUid?: (number|null);
            }

            /** Represents a ReqNextSystemMsg. */
            class ReqNextSystemMsg implements IReqNextSystemMsg {

                /**
                 * Constructs a new ReqNextSystemMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IReqNextSystemMsg);

                /** ReqNextSystemMsg msgNum. */
                public msgNum: number;

                /** ReqNextSystemMsg followingFriendSeq. */
                public followingFriendSeq: (number|Long);

                /** ReqNextSystemMsg followingGroupSeq. */
                public followingGroupSeq: (number|Long);

                /** ReqNextSystemMsg checktype. */
                public checktype: tencent.mobileim.structmsg.CheckType;

                /** ReqNextSystemMsg flag. */
                public flag?: (tencent.mobileim.structmsg.IFlagInfo|null);

                /** ReqNextSystemMsg language. */
                public language: number;

                /** ReqNextSystemMsg version. */
                public version: number;

                /** ReqNextSystemMsg friendMsgTypeFlag. */
                public friendMsgTypeFlag: (number|Long);

                /** ReqNextSystemMsg uint32ReqMsgType. */
                public uint32ReqMsgType: number;

                /** ReqNextSystemMsg uint32NeedUid. */
                public uint32NeedUid: number;

                /**
                 * Creates a new ReqNextSystemMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ReqNextSystemMsg instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IReqNextSystemMsg): tencent.mobileim.structmsg.ReqNextSystemMsg;

                /**
                 * Encodes the specified ReqNextSystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.ReqNextSystemMsg.verify|verify} messages.
                 * @param message ReqNextSystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IReqNextSystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ReqNextSystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqNextSystemMsg.verify|verify} messages.
                 * @param message ReqNextSystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IReqNextSystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ReqNextSystemMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ReqNextSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.ReqNextSystemMsg;

                /**
                 * Decodes a ReqNextSystemMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ReqNextSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.ReqNextSystemMsg;

                /**
                 * Verifies a ReqNextSystemMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ReqNextSystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ReqNextSystemMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.ReqNextSystemMsg;

                /**
                 * Creates a plain object from a ReqNextSystemMsg message. Also converts values to other types if specified.
                 * @param message ReqNextSystemMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.ReqNextSystemMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ReqNextSystemMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ReqNextSystemMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RspNextSystemMsg. */
            interface IRspNextSystemMsg {

                /** RspNextSystemMsg head */
                head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspNextSystemMsg msgs */
                msgs?: (tencent.mobileim.structmsg.IStructMsg[]|null);

                /** RspNextSystemMsg followingFriendSeq */
                followingFriendSeq?: (number|Long|null);

                /** RspNextSystemMsg followingGroupSeq */
                followingGroupSeq?: (number|Long|null);

                /** RspNextSystemMsg checktype */
                checktype?: (tencent.mobileim.structmsg.CheckType|null);

                /** RspNextSystemMsg bytesGameNick */
                bytesGameNick?: (string|null);

                /** RspNextSystemMsg bytesUndecidForQim */
                bytesUndecidForQim?: (Uint8Array|null);

                /** RspNextSystemMsg uint32UnReadCount3 */
                uint32UnReadCount3?: (number|null);
            }

            /** Represents a RspNextSystemMsg. */
            class RspNextSystemMsg implements IRspNextSystemMsg {

                /**
                 * Constructs a new RspNextSystemMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IRspNextSystemMsg);

                /** RspNextSystemMsg head. */
                public head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspNextSystemMsg msgs. */
                public msgs: tencent.mobileim.structmsg.IStructMsg[];

                /** RspNextSystemMsg followingFriendSeq. */
                public followingFriendSeq: (number|Long);

                /** RspNextSystemMsg followingGroupSeq. */
                public followingGroupSeq: (number|Long);

                /** RspNextSystemMsg checktype. */
                public checktype: tencent.mobileim.structmsg.CheckType;

                /** RspNextSystemMsg bytesGameNick. */
                public bytesGameNick: string;

                /** RspNextSystemMsg bytesUndecidForQim. */
                public bytesUndecidForQim: Uint8Array;

                /** RspNextSystemMsg uint32UnReadCount3. */
                public uint32UnReadCount3: number;

                /**
                 * Creates a new RspNextSystemMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RspNextSystemMsg instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IRspNextSystemMsg): tencent.mobileim.structmsg.RspNextSystemMsg;

                /**
                 * Encodes the specified RspNextSystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.RspNextSystemMsg.verify|verify} messages.
                 * @param message RspNextSystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IRspNextSystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RspNextSystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspNextSystemMsg.verify|verify} messages.
                 * @param message RspNextSystemMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IRspNextSystemMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RspNextSystemMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RspNextSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.RspNextSystemMsg;

                /**
                 * Decodes a RspNextSystemMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RspNextSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.RspNextSystemMsg;

                /**
                 * Verifies a RspNextSystemMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RspNextSystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RspNextSystemMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.RspNextSystemMsg;

                /**
                 * Creates a plain object from a RspNextSystemMsg message. Also converts values to other types if specified.
                 * @param message RspNextSystemMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.RspNextSystemMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RspNextSystemMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RspNextSystemMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ReqSystemMsgRead. */
            interface IReqSystemMsgRead {

                /** ReqSystemMsgRead latestFriendSeq */
                latestFriendSeq?: (number|Long|null);

                /** ReqSystemMsgRead latestGroupSeq */
                latestGroupSeq?: (number|Long|null);

                /** ReqSystemMsgRead type */
                type?: (number|null);

                /** ReqSystemMsgRead checktype */
                checktype?: (tencent.mobileim.structmsg.CheckType|null);

                /** ReqSystemMsgRead uint32ReqMsgType */
                uint32ReqMsgType?: (number|null);
            }

            /** Represents a ReqSystemMsgRead. */
            class ReqSystemMsgRead implements IReqSystemMsgRead {

                /**
                 * Constructs a new ReqSystemMsgRead.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IReqSystemMsgRead);

                /** ReqSystemMsgRead latestFriendSeq. */
                public latestFriendSeq: (number|Long);

                /** ReqSystemMsgRead latestGroupSeq. */
                public latestGroupSeq: (number|Long);

                /** ReqSystemMsgRead type. */
                public type: number;

                /** ReqSystemMsgRead checktype. */
                public checktype: tencent.mobileim.structmsg.CheckType;

                /** ReqSystemMsgRead uint32ReqMsgType. */
                public uint32ReqMsgType: number;

                /**
                 * Creates a new ReqSystemMsgRead instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ReqSystemMsgRead instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IReqSystemMsgRead): tencent.mobileim.structmsg.ReqSystemMsgRead;

                /**
                 * Encodes the specified ReqSystemMsgRead message. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgRead.verify|verify} messages.
                 * @param message ReqSystemMsgRead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IReqSystemMsgRead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ReqSystemMsgRead message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgRead.verify|verify} messages.
                 * @param message ReqSystemMsgRead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IReqSystemMsgRead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ReqSystemMsgRead message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ReqSystemMsgRead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.ReqSystemMsgRead;

                /**
                 * Decodes a ReqSystemMsgRead message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ReqSystemMsgRead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.ReqSystemMsgRead;

                /**
                 * Verifies a ReqSystemMsgRead message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ReqSystemMsgRead message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ReqSystemMsgRead
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.ReqSystemMsgRead;

                /**
                 * Creates a plain object from a ReqSystemMsgRead message. Also converts values to other types if specified.
                 * @param message ReqSystemMsgRead
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.ReqSystemMsgRead, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ReqSystemMsgRead to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ReqSystemMsgRead
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RspSystemMsgRead. */
            interface IRspSystemMsgRead {

                /** RspSystemMsgRead head */
                head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspSystemMsgRead type */
                type?: (number|null);

                /** RspSystemMsgRead checktype */
                checktype?: (tencent.mobileim.structmsg.CheckType|null);
            }

            /** Represents a RspSystemMsgRead. */
            class RspSystemMsgRead implements IRspSystemMsgRead {

                /**
                 * Constructs a new RspSystemMsgRead.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IRspSystemMsgRead);

                /** RspSystemMsgRead head. */
                public head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspSystemMsgRead type. */
                public type: number;

                /** RspSystemMsgRead checktype. */
                public checktype: tencent.mobileim.structmsg.CheckType;

                /**
                 * Creates a new RspSystemMsgRead instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RspSystemMsgRead instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IRspSystemMsgRead): tencent.mobileim.structmsg.RspSystemMsgRead;

                /**
                 * Encodes the specified RspSystemMsgRead message. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgRead.verify|verify} messages.
                 * @param message RspSystemMsgRead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IRspSystemMsgRead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RspSystemMsgRead message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgRead.verify|verify} messages.
                 * @param message RspSystemMsgRead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IRspSystemMsgRead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RspSystemMsgRead message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RspSystemMsgRead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.RspSystemMsgRead;

                /**
                 * Decodes a RspSystemMsgRead message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RspSystemMsgRead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.RspSystemMsgRead;

                /**
                 * Verifies a RspSystemMsgRead message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RspSystemMsgRead message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RspSystemMsgRead
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.RspSystemMsgRead;

                /**
                 * Creates a plain object from a RspSystemMsgRead message. Also converts values to other types if specified.
                 * @param message RspSystemMsgRead
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.RspSystemMsgRead, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RspSystemMsgRead to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RspSystemMsgRead
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ReqSystemMsgAction. */
            interface IReqSystemMsgAction {

                /** ReqSystemMsgAction msgType */
                msgType?: (tencent.mobileim.structmsg.StructMsgType|null);

                /** ReqSystemMsgAction msgSeq */
                msgSeq?: (number|Long|null);

                /** ReqSystemMsgAction reqUin */
                reqUin?: (number|Long|null);

                /** ReqSystemMsgAction subType */
                subType?: (number|null);

                /** ReqSystemMsgAction srcId */
                srcId?: (number|null);

                /** ReqSystemMsgAction subSrcId */
                subSrcId?: (number|null);

                /** ReqSystemMsgAction groupMsgType */
                groupMsgType?: (number|null);

                /** ReqSystemMsgAction actionInfo */
                actionInfo?: (tencent.mobileim.structmsg.ISystemMsgActionInfo|null);

                /** ReqSystemMsgAction language */
                language?: (number|null);
            }

            /** Represents a ReqSystemMsgAction. */
            class ReqSystemMsgAction implements IReqSystemMsgAction {

                /**
                 * Constructs a new ReqSystemMsgAction.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IReqSystemMsgAction);

                /** ReqSystemMsgAction msgType. */
                public msgType: tencent.mobileim.structmsg.StructMsgType;

                /** ReqSystemMsgAction msgSeq. */
                public msgSeq: (number|Long);

                /** ReqSystemMsgAction reqUin. */
                public reqUin: (number|Long);

                /** ReqSystemMsgAction subType. */
                public subType: number;

                /** ReqSystemMsgAction srcId. */
                public srcId: number;

                /** ReqSystemMsgAction subSrcId. */
                public subSrcId: number;

                /** ReqSystemMsgAction groupMsgType. */
                public groupMsgType: number;

                /** ReqSystemMsgAction actionInfo. */
                public actionInfo?: (tencent.mobileim.structmsg.ISystemMsgActionInfo|null);

                /** ReqSystemMsgAction language. */
                public language: number;

                /**
                 * Creates a new ReqSystemMsgAction instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ReqSystemMsgAction instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IReqSystemMsgAction): tencent.mobileim.structmsg.ReqSystemMsgAction;

                /**
                 * Encodes the specified ReqSystemMsgAction message. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgAction.verify|verify} messages.
                 * @param message ReqSystemMsgAction message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IReqSystemMsgAction, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ReqSystemMsgAction message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgAction.verify|verify} messages.
                 * @param message ReqSystemMsgAction message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IReqSystemMsgAction, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ReqSystemMsgAction message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ReqSystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.ReqSystemMsgAction;

                /**
                 * Decodes a ReqSystemMsgAction message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ReqSystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.ReqSystemMsgAction;

                /**
                 * Verifies a ReqSystemMsgAction message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ReqSystemMsgAction message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ReqSystemMsgAction
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.ReqSystemMsgAction;

                /**
                 * Creates a plain object from a ReqSystemMsgAction message. Also converts values to other types if specified.
                 * @param message ReqSystemMsgAction
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.ReqSystemMsgAction, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ReqSystemMsgAction to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ReqSystemMsgAction
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RspSystemMsgAction. */
            interface IRspSystemMsgAction {

                /** RspSystemMsgAction head */
                head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspSystemMsgAction msgDetail */
                msgDetail?: (string|null);

                /** RspSystemMsgAction type */
                type?: (number|null);

                /** RspSystemMsgAction msgInvalidDecided */
                msgInvalidDecided?: (string|null);

                /** RspSystemMsgAction remarkResult */
                remarkResult?: (number|null);
            }

            /** Represents a RspSystemMsgAction. */
            class RspSystemMsgAction implements IRspSystemMsgAction {

                /**
                 * Constructs a new RspSystemMsgAction.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.mobileim.structmsg.IRspSystemMsgAction);

                /** RspSystemMsgAction head. */
                public head?: (tencent.mobileim.structmsg.IRspHead|null);

                /** RspSystemMsgAction msgDetail. */
                public msgDetail: string;

                /** RspSystemMsgAction type. */
                public type: number;

                /** RspSystemMsgAction msgInvalidDecided. */
                public msgInvalidDecided: string;

                /** RspSystemMsgAction remarkResult. */
                public remarkResult: number;

                /**
                 * Creates a new RspSystemMsgAction instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RspSystemMsgAction instance
                 */
                public static create(properties?: tencent.mobileim.structmsg.IRspSystemMsgAction): tencent.mobileim.structmsg.RspSystemMsgAction;

                /**
                 * Encodes the specified RspSystemMsgAction message. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgAction.verify|verify} messages.
                 * @param message RspSystemMsgAction message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.mobileim.structmsg.IRspSystemMsgAction, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RspSystemMsgAction message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgAction.verify|verify} messages.
                 * @param message RspSystemMsgAction message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.mobileim.structmsg.IRspSystemMsgAction, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RspSystemMsgAction message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RspSystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.mobileim.structmsg.RspSystemMsgAction;

                /**
                 * Decodes a RspSystemMsgAction message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RspSystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.mobileim.structmsg.RspSystemMsgAction;

                /**
                 * Verifies a RspSystemMsgAction message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RspSystemMsgAction message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RspSystemMsgAction
                 */
                public static fromObject(object: { [k: string]: any }): tencent.mobileim.structmsg.RspSystemMsgAction;

                /**
                 * Creates a plain object from a RspSystemMsgAction message. Also converts values to other types if specified.
                 * @param message RspSystemMsgAction
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.mobileim.structmsg.RspSystemMsgAction, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RspSystemMsgAction to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RspSystemMsgAction
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }
    }
}
