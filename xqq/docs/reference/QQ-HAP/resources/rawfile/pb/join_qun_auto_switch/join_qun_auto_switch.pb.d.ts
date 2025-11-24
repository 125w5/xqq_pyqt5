import * as $protobuf from "@ohos/protobufjs";
import Long = require("long");
/** Namespace trpc. */
export namespace trpc {

    /** Namespace iqun. */
    namespace iqun {

        /** Namespace join_qun_auto_switch. */
        namespace join_qun_auto_switch {

            /** Represents a JoinQunAutoSwitch */
            class JoinQunAutoSwitch extends $protobuf.rpc.Service {

                /**
                 * Constructs a new JoinQunAutoSwitch service.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 */
                constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

                /**
                 * Creates new JoinQunAutoSwitch service using the specified rpc implementation.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 * @returns RPC service. Useful where requests and/or responses are streamed.
                 */
                public static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): JoinQunAutoSwitch;

                /**
                 * Calls ListGroups.
                 * @param request ListGroupsReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and ListGroupsRsp
                 */
                public listGroups(request: trpc.iqun.join_qun_auto_switch.IListGroupsReq, callback: trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch.ListGroupsCallback): void;

                /**
                 * Calls ListGroups.
                 * @param request ListGroupsReq message or plain object
                 * @returns Promise
                 */
                public listGroups(request: trpc.iqun.join_qun_auto_switch.IListGroupsReq): Promise<trpc.iqun.join_qun_auto_switch.ListGroupsRsp>;

                /**
                 * Calls AddSubGroups.
                 * @param request AddSubGroupsReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and AddSubGroupsRsp
                 */
                public addSubGroups(request: trpc.iqun.join_qun_auto_switch.IAddSubGroupsReq, callback: trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch.AddSubGroupsCallback): void;

                /**
                 * Calls AddSubGroups.
                 * @param request AddSubGroupsReq message or plain object
                 * @returns Promise
                 */
                public addSubGroups(request: trpc.iqun.join_qun_auto_switch.IAddSubGroupsReq): Promise<trpc.iqun.join_qun_auto_switch.AddSubGroupsRsp>;

                /**
                 * Calls DeleteSubGroup.
                 * @param request DeleteSubGroupReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and DeleteSubGroupRsp
                 */
                public deleteSubGroup(request: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupReq, callback: trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch.DeleteSubGroupCallback): void;

                /**
                 * Calls DeleteSubGroup.
                 * @param request DeleteSubGroupReq message or plain object
                 * @returns Promise
                 */
                public deleteSubGroup(request: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupReq): Promise<trpc.iqun.join_qun_auto_switch.DeleteSubGroupRsp>;

                /**
                 * Calls CheckGroups.
                 * @param request CheckGroupsReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and CheckGroupsRsp
                 */
                public checkGroups(request: trpc.iqun.join_qun_auto_switch.ICheckGroupsReq, callback: trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch.CheckGroupsCallback): void;

                /**
                 * Calls CheckGroups.
                 * @param request CheckGroupsReq message or plain object
                 * @returns Promise
                 */
                public checkGroups(request: trpc.iqun.join_qun_auto_switch.ICheckGroupsReq): Promise<trpc.iqun.join_qun_auto_switch.CheckGroupsRsp>;

                /**
                 * Calls RetrieveSubGroup.
                 * @param request RetrieveSubGroupReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and RetrieveSubGroupRsp
                 */
                public retrieveSubGroup(request: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupReq, callback: trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch.RetrieveSubGroupCallback): void;

                /**
                 * Calls RetrieveSubGroup.
                 * @param request RetrieveSubGroupReq message or plain object
                 * @returns Promise
                 */
                public retrieveSubGroup(request: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupReq): Promise<trpc.iqun.join_qun_auto_switch.RetrieveSubGroupRsp>;

                /**
                 * Calls CheckApplyStatus.
                 * @param request CheckApplyStatusReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and CheckApplyStatusRsp
                 */
                public checkApplyStatus(request: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusReq, callback: trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch.CheckApplyStatusCallback): void;

                /**
                 * Calls CheckApplyStatus.
                 * @param request CheckApplyStatusReq message or plain object
                 * @returns Promise
                 */
                public checkApplyStatus(request: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusReq): Promise<trpc.iqun.join_qun_auto_switch.CheckApplyStatusRsp>;

                /**
                 * Calls CheckSafeStatus.
                 * @param request CheckSafeStatusReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and CheckSafeStatusRsp
                 */
                public checkSafeStatus(request: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusReq, callback: trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch.CheckSafeStatusCallback): void;

                /**
                 * Calls CheckSafeStatus.
                 * @param request CheckSafeStatusReq message or plain object
                 * @returns Promise
                 */
                public checkSafeStatus(request: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusReq): Promise<trpc.iqun.join_qun_auto_switch.CheckSafeStatusRsp>;

                /**
                 * Calls SetAutoCreateGroupSwitch.
                 * @param request SetAutoCreateGroupSwitchReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and SetAutoCreateGroupSwitchRsp
                 */
                public setAutoCreateGroupSwitch(request: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchReq, callback: trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch.SetAutoCreateGroupSwitchCallback): void;

                /**
                 * Calls SetAutoCreateGroupSwitch.
                 * @param request SetAutoCreateGroupSwitchReq message or plain object
                 * @returns Promise
                 */
                public setAutoCreateGroupSwitch(request: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchReq): Promise<trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchRsp>;
            }

            namespace JoinQunAutoSwitch {

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch#listGroups}.
                 * @param error Error, if any
                 * @param [response] ListGroupsRsp
                 */
                type ListGroupsCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.ListGroupsRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch#addSubGroups}.
                 * @param error Error, if any
                 * @param [response] AddSubGroupsRsp
                 */
                type AddSubGroupsCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.AddSubGroupsRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch#deleteSubGroup}.
                 * @param error Error, if any
                 * @param [response] DeleteSubGroupRsp
                 */
                type DeleteSubGroupCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.DeleteSubGroupRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch#checkGroups}.
                 * @param error Error, if any
                 * @param [response] CheckGroupsRsp
                 */
                type CheckGroupsCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.CheckGroupsRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch#retrieveSubGroup}.
                 * @param error Error, if any
                 * @param [response] RetrieveSubGroupRsp
                 */
                type RetrieveSubGroupCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.RetrieveSubGroupRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch#checkApplyStatus}.
                 * @param error Error, if any
                 * @param [response] CheckApplyStatusRsp
                 */
                type CheckApplyStatusCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.CheckApplyStatusRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch#checkSafeStatus}.
                 * @param error Error, if any
                 * @param [response] CheckSafeStatusRsp
                 */
                type CheckSafeStatusCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.CheckSafeStatusRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.JoinQunAutoSwitch#setAutoCreateGroupSwitch}.
                 * @param error Error, if any
                 * @param [response] SetAutoCreateGroupSwitchRsp
                 */
                type SetAutoCreateGroupSwitchCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchRsp) => void;
            }

            /** Represents an AutoSwitchInternal */
            class AutoSwitchInternal extends $protobuf.rpc.Service {

                /**
                 * Constructs a new AutoSwitchInternal service.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 */
                constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

                /**
                 * Creates new AutoSwitchInternal service using the specified rpc implementation.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 * @returns RPC service. Useful where requests and/or responses are streamed.
                 */
                public static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): AutoSwitchInternal;

                /**
                 * Calls ListSubGroups.
                 * @param request ListSubGroupsReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and ListSubGroupsRsp
                 */
                public listSubGroups(request: trpc.iqun.join_qun_auto_switch.IListSubGroupsReq, callback: trpc.iqun.join_qun_auto_switch.AutoSwitchInternal.ListSubGroupsCallback): void;

                /**
                 * Calls ListSubGroups.
                 * @param request ListSubGroupsReq message or plain object
                 * @returns Promise
                 */
                public listSubGroups(request: trpc.iqun.join_qun_auto_switch.IListSubGroupsReq): Promise<trpc.iqun.join_qun_auto_switch.ListSubGroupsRsp>;

                /**
                 * Calls QueryMasterGroup.
                 * @param request QueryMasterGroupReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and QueryMasterGroupRsp
                 */
                public queryMasterGroup(request: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupReq, callback: trpc.iqun.join_qun_auto_switch.AutoSwitchInternal.QueryMasterGroupCallback): void;

                /**
                 * Calls QueryMasterGroup.
                 * @param request QueryMasterGroupReq message or plain object
                 * @returns Promise
                 */
                public queryMasterGroup(request: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupReq): Promise<trpc.iqun.join_qun_auto_switch.QueryMasterGroupRsp>;

                /**
                 * Calls CreateJoinURL.
                 * @param request CreateJoinURLReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and CreateJoinURLRsp
                 */
                public createJoinURL(request: trpc.iqun.join_qun_auto_switch.ICreateJoinURLReq, callback: trpc.iqun.join_qun_auto_switch.AutoSwitchInternal.CreateJoinURLCallback): void;

                /**
                 * Calls CreateJoinURL.
                 * @param request CreateJoinURLReq message or plain object
                 * @returns Promise
                 */
                public createJoinURL(request: trpc.iqun.join_qun_auto_switch.ICreateJoinURLReq): Promise<trpc.iqun.join_qun_auto_switch.CreateJoinURLRsp>;

                /**
                 * Calls RetrieveJoinURL.
                 * @param request RetrieveJoinURLReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and RetrieveJoinURLRsp
                 */
                public retrieveJoinURL(request: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLReq, callback: trpc.iqun.join_qun_auto_switch.AutoSwitchInternal.RetrieveJoinURLCallback): void;

                /**
                 * Calls RetrieveJoinURL.
                 * @param request RetrieveJoinURLReq message or plain object
                 * @returns Promise
                 */
                public retrieveJoinURL(request: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLReq): Promise<trpc.iqun.join_qun_auto_switch.RetrieveJoinURLRsp>;
            }

            namespace AutoSwitchInternal {

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.AutoSwitchInternal#listSubGroups}.
                 * @param error Error, if any
                 * @param [response] ListSubGroupsRsp
                 */
                type ListSubGroupsCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.ListSubGroupsRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.AutoSwitchInternal#queryMasterGroup}.
                 * @param error Error, if any
                 * @param [response] QueryMasterGroupRsp
                 */
                type QueryMasterGroupCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.QueryMasterGroupRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.AutoSwitchInternal#createJoinURL}.
                 * @param error Error, if any
                 * @param [response] CreateJoinURLRsp
                 */
                type CreateJoinURLCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.CreateJoinURLRsp) => void;

                /**
                 * Callback as used by {@link trpc.iqun.join_qun_auto_switch.AutoSwitchInternal#retrieveJoinURL}.
                 * @param error Error, if any
                 * @param [response] RetrieveJoinURLRsp
                 */
                type RetrieveJoinURLCallback = (error: (Error|null), response?: trpc.iqun.join_qun_auto_switch.RetrieveJoinURLRsp) => void;
            }

            /** Properties of a SetAutoCreateGroupSwitchReq. */
            interface ISetAutoCreateGroupSwitchReq {

                /** SetAutoCreateGroupSwitchReq groupId */
                groupId?: (number|Long|null);

                /** SetAutoCreateGroupSwitchReq switchValue */
                switchValue?: (number|null);
            }

            /** Represents a SetAutoCreateGroupSwitchReq. */
            class SetAutoCreateGroupSwitchReq implements ISetAutoCreateGroupSwitchReq {

                /**
                 * Constructs a new SetAutoCreateGroupSwitchReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchReq);

                /** SetAutoCreateGroupSwitchReq groupId. */
                public groupId: (number|Long);

                /** SetAutoCreateGroupSwitchReq switchValue. */
                public switchValue: number;

                /**
                 * Creates a new SetAutoCreateGroupSwitchReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SetAutoCreateGroupSwitchReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchReq): trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchReq;

                /**
                 * Encodes the specified SetAutoCreateGroupSwitchReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchReq.verify|verify} messages.
                 * @param message SetAutoCreateGroupSwitchReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SetAutoCreateGroupSwitchReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchReq.verify|verify} messages.
                 * @param message SetAutoCreateGroupSwitchReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SetAutoCreateGroupSwitchReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SetAutoCreateGroupSwitchReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchReq;

                /**
                 * Decodes a SetAutoCreateGroupSwitchReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SetAutoCreateGroupSwitchReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchReq;

                /**
                 * Verifies a SetAutoCreateGroupSwitchReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SetAutoCreateGroupSwitchReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SetAutoCreateGroupSwitchReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchReq;

                /**
                 * Creates a plain object from a SetAutoCreateGroupSwitchReq message. Also converts values to other types if specified.
                 * @param message SetAutoCreateGroupSwitchReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SetAutoCreateGroupSwitchReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SetAutoCreateGroupSwitchReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** SwitchValue enum. */
            enum SwitchValue {
                UNKNOWN_VALUE = 0,
                OPEN = 1,
                CLOSE = 2
            }

            /** Properties of a SetAutoCreateGroupSwitchRsp. */
            interface ISetAutoCreateGroupSwitchRsp {
            }

            /** Represents a SetAutoCreateGroupSwitchRsp. */
            class SetAutoCreateGroupSwitchRsp implements ISetAutoCreateGroupSwitchRsp {

                /**
                 * Constructs a new SetAutoCreateGroupSwitchRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchRsp);

                /**
                 * Creates a new SetAutoCreateGroupSwitchRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SetAutoCreateGroupSwitchRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchRsp): trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchRsp;

                /**
                 * Encodes the specified SetAutoCreateGroupSwitchRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchRsp.verify|verify} messages.
                 * @param message SetAutoCreateGroupSwitchRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SetAutoCreateGroupSwitchRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchRsp.verify|verify} messages.
                 * @param message SetAutoCreateGroupSwitchRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ISetAutoCreateGroupSwitchRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SetAutoCreateGroupSwitchRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SetAutoCreateGroupSwitchRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchRsp;

                /**
                 * Decodes a SetAutoCreateGroupSwitchRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SetAutoCreateGroupSwitchRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchRsp;

                /**
                 * Verifies a SetAutoCreateGroupSwitchRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SetAutoCreateGroupSwitchRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SetAutoCreateGroupSwitchRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchRsp;

                /**
                 * Creates a plain object from a SetAutoCreateGroupSwitchRsp message. Also converts values to other types if specified.
                 * @param message SetAutoCreateGroupSwitchRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.SetAutoCreateGroupSwitchRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SetAutoCreateGroupSwitchRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SetAutoCreateGroupSwitchRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CheckApplyStatusReq. */
            interface ICheckApplyStatusReq {
            }

            /** Represents a CheckApplyStatusReq. */
            class CheckApplyStatusReq implements ICheckApplyStatusReq {

                /**
                 * Constructs a new CheckApplyStatusReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusReq);

                /**
                 * Creates a new CheckApplyStatusReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CheckApplyStatusReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusReq): trpc.iqun.join_qun_auto_switch.CheckApplyStatusReq;

                /**
                 * Encodes the specified CheckApplyStatusReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckApplyStatusReq.verify|verify} messages.
                 * @param message CheckApplyStatusReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CheckApplyStatusReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckApplyStatusReq.verify|verify} messages.
                 * @param message CheckApplyStatusReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CheckApplyStatusReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CheckApplyStatusReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CheckApplyStatusReq;

                /**
                 * Decodes a CheckApplyStatusReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CheckApplyStatusReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CheckApplyStatusReq;

                /**
                 * Verifies a CheckApplyStatusReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CheckApplyStatusReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CheckApplyStatusReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CheckApplyStatusReq;

                /**
                 * Creates a plain object from a CheckApplyStatusReq message. Also converts values to other types if specified.
                 * @param message CheckApplyStatusReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CheckApplyStatusReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CheckApplyStatusReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CheckApplyStatusReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CheckApplyStatusRsp. */
            interface ICheckApplyStatusRsp {

                /** CheckApplyStatusRsp applyStatus */
                applyStatus?: (number|null);
            }

            /** Represents a CheckApplyStatusRsp. */
            class CheckApplyStatusRsp implements ICheckApplyStatusRsp {

                /**
                 * Constructs a new CheckApplyStatusRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusRsp);

                /** CheckApplyStatusRsp applyStatus. */
                public applyStatus: number;

                /**
                 * Creates a new CheckApplyStatusRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CheckApplyStatusRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusRsp): trpc.iqun.join_qun_auto_switch.CheckApplyStatusRsp;

                /**
                 * Encodes the specified CheckApplyStatusRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckApplyStatusRsp.verify|verify} messages.
                 * @param message CheckApplyStatusRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CheckApplyStatusRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckApplyStatusRsp.verify|verify} messages.
                 * @param message CheckApplyStatusRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICheckApplyStatusRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CheckApplyStatusRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CheckApplyStatusRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CheckApplyStatusRsp;

                /**
                 * Decodes a CheckApplyStatusRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CheckApplyStatusRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CheckApplyStatusRsp;

                /**
                 * Verifies a CheckApplyStatusRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CheckApplyStatusRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CheckApplyStatusRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CheckApplyStatusRsp;

                /**
                 * Creates a plain object from a CheckApplyStatusRsp message. Also converts values to other types if specified.
                 * @param message CheckApplyStatusRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CheckApplyStatusRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CheckApplyStatusRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CheckApplyStatusRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** ApplyStatus enum. */
            enum ApplyStatus {
                WITHOUT_APPLY = 0,
                REJECTED = 1,
                APPROVED = 2
            }

            /** Properties of a CheckSafeStatusReq. */
            interface ICheckSafeStatusReq {

                /** CheckSafeStatusReq groupId */
                groupId?: (number|Long|null);
            }

            /** Represents a CheckSafeStatusReq. */
            class CheckSafeStatusReq implements ICheckSafeStatusReq {

                /**
                 * Constructs a new CheckSafeStatusReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusReq);

                /** CheckSafeStatusReq groupId. */
                public groupId: (number|Long);

                /**
                 * Creates a new CheckSafeStatusReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CheckSafeStatusReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusReq): trpc.iqun.join_qun_auto_switch.CheckSafeStatusReq;

                /**
                 * Encodes the specified CheckSafeStatusReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckSafeStatusReq.verify|verify} messages.
                 * @param message CheckSafeStatusReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CheckSafeStatusReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckSafeStatusReq.verify|verify} messages.
                 * @param message CheckSafeStatusReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CheckSafeStatusReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CheckSafeStatusReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CheckSafeStatusReq;

                /**
                 * Decodes a CheckSafeStatusReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CheckSafeStatusReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CheckSafeStatusReq;

                /**
                 * Verifies a CheckSafeStatusReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CheckSafeStatusReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CheckSafeStatusReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CheckSafeStatusReq;

                /**
                 * Creates a plain object from a CheckSafeStatusReq message. Also converts values to other types if specified.
                 * @param message CheckSafeStatusReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CheckSafeStatusReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CheckSafeStatusReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CheckSafeStatusReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CheckSafeStatusRsp. */
            interface ICheckSafeStatusRsp {

                /** CheckSafeStatusRsp status */
                status?: (number|null);
            }

            /** Represents a CheckSafeStatusRsp. */
            class CheckSafeStatusRsp implements ICheckSafeStatusRsp {

                /**
                 * Constructs a new CheckSafeStatusRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusRsp);

                /** CheckSafeStatusRsp status. */
                public status: number;

                /**
                 * Creates a new CheckSafeStatusRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CheckSafeStatusRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusRsp): trpc.iqun.join_qun_auto_switch.CheckSafeStatusRsp;

                /**
                 * Encodes the specified CheckSafeStatusRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckSafeStatusRsp.verify|verify} messages.
                 * @param message CheckSafeStatusRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CheckSafeStatusRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckSafeStatusRsp.verify|verify} messages.
                 * @param message CheckSafeStatusRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICheckSafeStatusRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CheckSafeStatusRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CheckSafeStatusRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CheckSafeStatusRsp;

                /**
                 * Decodes a CheckSafeStatusRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CheckSafeStatusRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CheckSafeStatusRsp;

                /**
                 * Verifies a CheckSafeStatusRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CheckSafeStatusRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CheckSafeStatusRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CheckSafeStatusRsp;

                /**
                 * Creates a plain object from a CheckSafeStatusRsp message. Also converts values to other types if specified.
                 * @param message CheckSafeStatusRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CheckSafeStatusRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CheckSafeStatusRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CheckSafeStatusRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** SafeStatus enum. */
            enum SafeStatus {
                NORMAL_STATUS = 0,
                UNSAFE_STATUS = 1
            }

            /** Properties of a CreateSubGroupsReq. */
            interface ICreateSubGroupsReq {

                /** CreateSubGroupsReq masterGroup */
                masterGroup?: (string|null);

                /** CreateSubGroupsReq subGroups */
                subGroups?: (string[]|null);
            }

            /** Represents a CreateSubGroupsReq. */
            class CreateSubGroupsReq implements ICreateSubGroupsReq {

                /**
                 * Constructs a new CreateSubGroupsReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICreateSubGroupsReq);

                /** CreateSubGroupsReq masterGroup. */
                public masterGroup: string;

                /** CreateSubGroupsReq subGroups. */
                public subGroups: string[];

                /**
                 * Creates a new CreateSubGroupsReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CreateSubGroupsReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICreateSubGroupsReq): trpc.iqun.join_qun_auto_switch.CreateSubGroupsReq;

                /**
                 * Encodes the specified CreateSubGroupsReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CreateSubGroupsReq.verify|verify} messages.
                 * @param message CreateSubGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICreateSubGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CreateSubGroupsReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CreateSubGroupsReq.verify|verify} messages.
                 * @param message CreateSubGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICreateSubGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CreateSubGroupsReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CreateSubGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CreateSubGroupsReq;

                /**
                 * Decodes a CreateSubGroupsReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CreateSubGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CreateSubGroupsReq;

                /**
                 * Verifies a CreateSubGroupsReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CreateSubGroupsReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CreateSubGroupsReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CreateSubGroupsReq;

                /**
                 * Creates a plain object from a CreateSubGroupsReq message. Also converts values to other types if specified.
                 * @param message CreateSubGroupsReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CreateSubGroupsReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CreateSubGroupsReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CreateSubGroupsReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CreateSubGroupsRsp. */
            interface ICreateSubGroupsRsp {
            }

            /** Represents a CreateSubGroupsRsp. */
            class CreateSubGroupsRsp implements ICreateSubGroupsRsp {

                /**
                 * Constructs a new CreateSubGroupsRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICreateSubGroupsRsp);

                /**
                 * Creates a new CreateSubGroupsRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CreateSubGroupsRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICreateSubGroupsRsp): trpc.iqun.join_qun_auto_switch.CreateSubGroupsRsp;

                /**
                 * Encodes the specified CreateSubGroupsRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CreateSubGroupsRsp.verify|verify} messages.
                 * @param message CreateSubGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICreateSubGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CreateSubGroupsRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CreateSubGroupsRsp.verify|verify} messages.
                 * @param message CreateSubGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICreateSubGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CreateSubGroupsRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CreateSubGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CreateSubGroupsRsp;

                /**
                 * Decodes a CreateSubGroupsRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CreateSubGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CreateSubGroupsRsp;

                /**
                 * Verifies a CreateSubGroupsRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CreateSubGroupsRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CreateSubGroupsRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CreateSubGroupsRsp;

                /**
                 * Creates a plain object from a CreateSubGroupsRsp message. Also converts values to other types if specified.
                 * @param message CreateSubGroupsRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CreateSubGroupsRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CreateSubGroupsRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CreateSubGroupsRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an AddSubGroupsReq. */
            interface IAddSubGroupsReq {

                /** AddSubGroupsReq masterGroup */
                masterGroup?: (string|null);

                /** AddSubGroupsReq subGroups */
                subGroups?: (string[]|null);
            }

            /** Represents an AddSubGroupsReq. */
            class AddSubGroupsReq implements IAddSubGroupsReq {

                /**
                 * Constructs a new AddSubGroupsReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IAddSubGroupsReq);

                /** AddSubGroupsReq masterGroup. */
                public masterGroup: string;

                /** AddSubGroupsReq subGroups. */
                public subGroups: string[];

                /**
                 * Creates a new AddSubGroupsReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns AddSubGroupsReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IAddSubGroupsReq): trpc.iqun.join_qun_auto_switch.AddSubGroupsReq;

                /**
                 * Encodes the specified AddSubGroupsReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.AddSubGroupsReq.verify|verify} messages.
                 * @param message AddSubGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IAddSubGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified AddSubGroupsReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.AddSubGroupsReq.verify|verify} messages.
                 * @param message AddSubGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IAddSubGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an AddSubGroupsReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns AddSubGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.AddSubGroupsReq;

                /**
                 * Decodes an AddSubGroupsReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns AddSubGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.AddSubGroupsReq;

                /**
                 * Verifies an AddSubGroupsReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an AddSubGroupsReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns AddSubGroupsReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.AddSubGroupsReq;

                /**
                 * Creates a plain object from an AddSubGroupsReq message. Also converts values to other types if specified.
                 * @param message AddSubGroupsReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.AddSubGroupsReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this AddSubGroupsReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for AddSubGroupsReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an AddSubGroupsRsp. */
            interface IAddSubGroupsRsp {

                /** AddSubGroupsRsp master */
                master?: (trpc.iqun.join_qun_auto_switch.IGroup|null);

                /** AddSubGroupsRsp subGroups */
                subGroups?: (trpc.iqun.join_qun_auto_switch.IGroup[]|null);
            }

            /** Represents an AddSubGroupsRsp. */
            class AddSubGroupsRsp implements IAddSubGroupsRsp {

                /**
                 * Constructs a new AddSubGroupsRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IAddSubGroupsRsp);

                /** AddSubGroupsRsp master. */
                public master?: (trpc.iqun.join_qun_auto_switch.IGroup|null);

                /** AddSubGroupsRsp subGroups. */
                public subGroups: trpc.iqun.join_qun_auto_switch.IGroup[];

                /**
                 * Creates a new AddSubGroupsRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns AddSubGroupsRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IAddSubGroupsRsp): trpc.iqun.join_qun_auto_switch.AddSubGroupsRsp;

                /**
                 * Encodes the specified AddSubGroupsRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.AddSubGroupsRsp.verify|verify} messages.
                 * @param message AddSubGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IAddSubGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified AddSubGroupsRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.AddSubGroupsRsp.verify|verify} messages.
                 * @param message AddSubGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IAddSubGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an AddSubGroupsRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns AddSubGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.AddSubGroupsRsp;

                /**
                 * Decodes an AddSubGroupsRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns AddSubGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.AddSubGroupsRsp;

                /**
                 * Verifies an AddSubGroupsRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an AddSubGroupsRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns AddSubGroupsRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.AddSubGroupsRsp;

                /**
                 * Creates a plain object from an AddSubGroupsRsp message. Also converts values to other types if specified.
                 * @param message AddSubGroupsRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.AddSubGroupsRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this AddSubGroupsRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for AddSubGroupsRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ListGroupsReq. */
            interface IListGroupsReq {

                /** ListGroupsReq groupId */
                groupId?: (string|null);
            }

            /** Represents a ListGroupsReq. */
            class ListGroupsReq implements IListGroupsReq {

                /**
                 * Constructs a new ListGroupsReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IListGroupsReq);

                /** ListGroupsReq groupId. */
                public groupId: string;

                /**
                 * Creates a new ListGroupsReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ListGroupsReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IListGroupsReq): trpc.iqun.join_qun_auto_switch.ListGroupsReq;

                /**
                 * Encodes the specified ListGroupsReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.ListGroupsReq.verify|verify} messages.
                 * @param message ListGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IListGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ListGroupsReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.ListGroupsReq.verify|verify} messages.
                 * @param message ListGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IListGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ListGroupsReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ListGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.ListGroupsReq;

                /**
                 * Decodes a ListGroupsReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ListGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.ListGroupsReq;

                /**
                 * Verifies a ListGroupsReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ListGroupsReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ListGroupsReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.ListGroupsReq;

                /**
                 * Creates a plain object from a ListGroupsReq message. Also converts values to other types if specified.
                 * @param message ListGroupsReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.ListGroupsReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ListGroupsReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ListGroupsReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ListGroupsRsp. */
            interface IListGroupsRsp {

                /** ListGroupsRsp master */
                master?: (trpc.iqun.join_qun_auto_switch.IGroup|null);

                /** ListGroupsRsp subGroups */
                subGroups?: (trpc.iqun.join_qun_auto_switch.IGroup[]|null);

                /** ListGroupsRsp isMaster */
                isMaster?: (boolean|null);
            }

            /** Represents a ListGroupsRsp. */
            class ListGroupsRsp implements IListGroupsRsp {

                /**
                 * Constructs a new ListGroupsRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IListGroupsRsp);

                /** ListGroupsRsp master. */
                public master?: (trpc.iqun.join_qun_auto_switch.IGroup|null);

                /** ListGroupsRsp subGroups. */
                public subGroups: trpc.iqun.join_qun_auto_switch.IGroup[];

                /** ListGroupsRsp isMaster. */
                public isMaster: boolean;

                /**
                 * Creates a new ListGroupsRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ListGroupsRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IListGroupsRsp): trpc.iqun.join_qun_auto_switch.ListGroupsRsp;

                /**
                 * Encodes the specified ListGroupsRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.ListGroupsRsp.verify|verify} messages.
                 * @param message ListGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IListGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ListGroupsRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.ListGroupsRsp.verify|verify} messages.
                 * @param message ListGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IListGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ListGroupsRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ListGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.ListGroupsRsp;

                /**
                 * Decodes a ListGroupsRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ListGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.ListGroupsRsp;

                /**
                 * Verifies a ListGroupsRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ListGroupsRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ListGroupsRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.ListGroupsRsp;

                /**
                 * Creates a plain object from a ListGroupsRsp message. Also converts values to other types if specified.
                 * @param message ListGroupsRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.ListGroupsRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ListGroupsRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ListGroupsRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ListSubGroupsReq. */
            interface IListSubGroupsReq {

                /** ListSubGroupsReq groupId */
                groupId?: (string|null);
            }

            /** Represents a ListSubGroupsReq. */
            class ListSubGroupsReq implements IListSubGroupsReq {

                /**
                 * Constructs a new ListSubGroupsReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IListSubGroupsReq);

                /** ListSubGroupsReq groupId. */
                public groupId: string;

                /**
                 * Creates a new ListSubGroupsReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ListSubGroupsReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IListSubGroupsReq): trpc.iqun.join_qun_auto_switch.ListSubGroupsReq;

                /**
                 * Encodes the specified ListSubGroupsReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.ListSubGroupsReq.verify|verify} messages.
                 * @param message ListSubGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IListSubGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ListSubGroupsReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.ListSubGroupsReq.verify|verify} messages.
                 * @param message ListSubGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IListSubGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ListSubGroupsReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ListSubGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.ListSubGroupsReq;

                /**
                 * Decodes a ListSubGroupsReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ListSubGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.ListSubGroupsReq;

                /**
                 * Verifies a ListSubGroupsReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ListSubGroupsReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ListSubGroupsReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.ListSubGroupsReq;

                /**
                 * Creates a plain object from a ListSubGroupsReq message. Also converts values to other types if specified.
                 * @param message ListSubGroupsReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.ListSubGroupsReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ListSubGroupsReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ListSubGroupsReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ListSubGroupsRsp. */
            interface IListSubGroupsRsp {

                /** ListSubGroupsRsp master */
                master?: (string|null);

                /** ListSubGroupsRsp subGroups */
                subGroups?: (string[]|null);
            }

            /** Represents a ListSubGroupsRsp. */
            class ListSubGroupsRsp implements IListSubGroupsRsp {

                /**
                 * Constructs a new ListSubGroupsRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IListSubGroupsRsp);

                /** ListSubGroupsRsp master. */
                public master: string;

                /** ListSubGroupsRsp subGroups. */
                public subGroups: string[];

                /**
                 * Creates a new ListSubGroupsRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ListSubGroupsRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IListSubGroupsRsp): trpc.iqun.join_qun_auto_switch.ListSubGroupsRsp;

                /**
                 * Encodes the specified ListSubGroupsRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.ListSubGroupsRsp.verify|verify} messages.
                 * @param message ListSubGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IListSubGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ListSubGroupsRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.ListSubGroupsRsp.verify|verify} messages.
                 * @param message ListSubGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IListSubGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ListSubGroupsRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ListSubGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.ListSubGroupsRsp;

                /**
                 * Decodes a ListSubGroupsRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ListSubGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.ListSubGroupsRsp;

                /**
                 * Verifies a ListSubGroupsRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ListSubGroupsRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ListSubGroupsRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.ListSubGroupsRsp;

                /**
                 * Creates a plain object from a ListSubGroupsRsp message. Also converts values to other types if specified.
                 * @param message ListSubGroupsRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.ListSubGroupsRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ListSubGroupsRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ListSubGroupsRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a DeleteSubGroupReq. */
            interface IDeleteSubGroupReq {

                /** DeleteSubGroupReq masterGroup */
                masterGroup?: (string|null);

                /** DeleteSubGroupReq subGroup */
                subGroup?: (string|null);
            }

            /** Represents a DeleteSubGroupReq. */
            class DeleteSubGroupReq implements IDeleteSubGroupReq {

                /**
                 * Constructs a new DeleteSubGroupReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupReq);

                /** DeleteSubGroupReq masterGroup. */
                public masterGroup: string;

                /** DeleteSubGroupReq subGroup. */
                public subGroup: string;

                /**
                 * Creates a new DeleteSubGroupReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns DeleteSubGroupReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupReq): trpc.iqun.join_qun_auto_switch.DeleteSubGroupReq;

                /**
                 * Encodes the specified DeleteSubGroupReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.DeleteSubGroupReq.verify|verify} messages.
                 * @param message DeleteSubGroupReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified DeleteSubGroupReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.DeleteSubGroupReq.verify|verify} messages.
                 * @param message DeleteSubGroupReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a DeleteSubGroupReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns DeleteSubGroupReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.DeleteSubGroupReq;

                /**
                 * Decodes a DeleteSubGroupReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns DeleteSubGroupReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.DeleteSubGroupReq;

                /**
                 * Verifies a DeleteSubGroupReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a DeleteSubGroupReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns DeleteSubGroupReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.DeleteSubGroupReq;

                /**
                 * Creates a plain object from a DeleteSubGroupReq message. Also converts values to other types if specified.
                 * @param message DeleteSubGroupReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.DeleteSubGroupReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this DeleteSubGroupReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for DeleteSubGroupReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a DeleteSubGroupRsp. */
            interface IDeleteSubGroupRsp {
            }

            /** Represents a DeleteSubGroupRsp. */
            class DeleteSubGroupRsp implements IDeleteSubGroupRsp {

                /**
                 * Constructs a new DeleteSubGroupRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupRsp);

                /**
                 * Creates a new DeleteSubGroupRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns DeleteSubGroupRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupRsp): trpc.iqun.join_qun_auto_switch.DeleteSubGroupRsp;

                /**
                 * Encodes the specified DeleteSubGroupRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.DeleteSubGroupRsp.verify|verify} messages.
                 * @param message DeleteSubGroupRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified DeleteSubGroupRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.DeleteSubGroupRsp.verify|verify} messages.
                 * @param message DeleteSubGroupRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IDeleteSubGroupRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a DeleteSubGroupRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns DeleteSubGroupRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.DeleteSubGroupRsp;

                /**
                 * Decodes a DeleteSubGroupRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns DeleteSubGroupRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.DeleteSubGroupRsp;

                /**
                 * Verifies a DeleteSubGroupRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a DeleteSubGroupRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns DeleteSubGroupRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.DeleteSubGroupRsp;

                /**
                 * Creates a plain object from a DeleteSubGroupRsp message. Also converts values to other types if specified.
                 * @param message DeleteSubGroupRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.DeleteSubGroupRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this DeleteSubGroupRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for DeleteSubGroupRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CheckGroupsReq. */
            interface ICheckGroupsReq {

                /** CheckGroupsReq masterGroup */
                masterGroup?: (string|null);

                /** CheckGroupsReq subGroups */
                subGroups?: (string[]|null);
            }

            /** Represents a CheckGroupsReq. */
            class CheckGroupsReq implements ICheckGroupsReq {

                /**
                 * Constructs a new CheckGroupsReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICheckGroupsReq);

                /** CheckGroupsReq masterGroup. */
                public masterGroup: string;

                /** CheckGroupsReq subGroups. */
                public subGroups: string[];

                /**
                 * Creates a new CheckGroupsReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CheckGroupsReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICheckGroupsReq): trpc.iqun.join_qun_auto_switch.CheckGroupsReq;

                /**
                 * Encodes the specified CheckGroupsReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckGroupsReq.verify|verify} messages.
                 * @param message CheckGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICheckGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CheckGroupsReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckGroupsReq.verify|verify} messages.
                 * @param message CheckGroupsReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICheckGroupsReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CheckGroupsReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CheckGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CheckGroupsReq;

                /**
                 * Decodes a CheckGroupsReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CheckGroupsReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CheckGroupsReq;

                /**
                 * Verifies a CheckGroupsReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CheckGroupsReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CheckGroupsReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CheckGroupsReq;

                /**
                 * Creates a plain object from a CheckGroupsReq message. Also converts values to other types if specified.
                 * @param message CheckGroupsReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CheckGroupsReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CheckGroupsReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CheckGroupsReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CheckGroupsRsp. */
            interface ICheckGroupsRsp {

                /** CheckGroupsRsp nameWrongGroup */
                nameWrongGroup?: (string[]|null);

                /** CheckGroupsRsp bindedGroups */
                bindedGroups?: (string[]|null);

                /** CheckGroupsRsp sourceGroups */
                sourceGroups?: (string[]|null);

                /** CheckGroupsRsp bindedMasterGroups */
                bindedMasterGroups?: (string[]|null);

                /** CheckGroupsRsp bindedSubGroups */
                bindedSubGroups?: (trpc.iqun.join_qun_auto_switch.IBindedSubGroup[]|null);

                /** CheckGroupsRsp unsafeGroups */
                unsafeGroups?: (string[]|null);
            }

            /** Represents a CheckGroupsRsp. */
            class CheckGroupsRsp implements ICheckGroupsRsp {

                /**
                 * Constructs a new CheckGroupsRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICheckGroupsRsp);

                /** CheckGroupsRsp nameWrongGroup. */
                public nameWrongGroup: string[];

                /** CheckGroupsRsp bindedGroups. */
                public bindedGroups: string[];

                /** CheckGroupsRsp sourceGroups. */
                public sourceGroups: string[];

                /** CheckGroupsRsp bindedMasterGroups. */
                public bindedMasterGroups: string[];

                /** CheckGroupsRsp bindedSubGroups. */
                public bindedSubGroups: trpc.iqun.join_qun_auto_switch.IBindedSubGroup[];

                /** CheckGroupsRsp unsafeGroups. */
                public unsafeGroups: string[];

                /**
                 * Creates a new CheckGroupsRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CheckGroupsRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICheckGroupsRsp): trpc.iqun.join_qun_auto_switch.CheckGroupsRsp;

                /**
                 * Encodes the specified CheckGroupsRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckGroupsRsp.verify|verify} messages.
                 * @param message CheckGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICheckGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CheckGroupsRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CheckGroupsRsp.verify|verify} messages.
                 * @param message CheckGroupsRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICheckGroupsRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CheckGroupsRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CheckGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CheckGroupsRsp;

                /**
                 * Decodes a CheckGroupsRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CheckGroupsRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CheckGroupsRsp;

                /**
                 * Verifies a CheckGroupsRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CheckGroupsRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CheckGroupsRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CheckGroupsRsp;

                /**
                 * Creates a plain object from a CheckGroupsRsp message. Also converts values to other types if specified.
                 * @param message CheckGroupsRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CheckGroupsRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CheckGroupsRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CheckGroupsRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a BindedSubGroup. */
            interface IBindedSubGroup {

                /** BindedSubGroup groupId */
                groupId?: (string|null);

                /** BindedSubGroup masterGroupId */
                masterGroupId?: (string|null);
            }

            /** Represents a BindedSubGroup. */
            class BindedSubGroup implements IBindedSubGroup {

                /**
                 * Constructs a new BindedSubGroup.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IBindedSubGroup);

                /** BindedSubGroup groupId. */
                public groupId: string;

                /** BindedSubGroup masterGroupId. */
                public masterGroupId: string;

                /**
                 * Creates a new BindedSubGroup instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns BindedSubGroup instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IBindedSubGroup): trpc.iqun.join_qun_auto_switch.BindedSubGroup;

                /**
                 * Encodes the specified BindedSubGroup message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.BindedSubGroup.verify|verify} messages.
                 * @param message BindedSubGroup message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IBindedSubGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified BindedSubGroup message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.BindedSubGroup.verify|verify} messages.
                 * @param message BindedSubGroup message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IBindedSubGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a BindedSubGroup message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns BindedSubGroup
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.BindedSubGroup;

                /**
                 * Decodes a BindedSubGroup message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns BindedSubGroup
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.BindedSubGroup;

                /**
                 * Verifies a BindedSubGroup message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a BindedSubGroup message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns BindedSubGroup
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.BindedSubGroup;

                /**
                 * Creates a plain object from a BindedSubGroup message. Also converts values to other types if specified.
                 * @param message BindedSubGroup
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.BindedSubGroup, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this BindedSubGroup to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for BindedSubGroup
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a QueryMasterGroupReq. */
            interface IQueryMasterGroupReq {

                /** QueryMasterGroupReq subGroup */
                subGroup?: (string|null);
            }

            /** Represents a QueryMasterGroupReq. */
            class QueryMasterGroupReq implements IQueryMasterGroupReq {

                /**
                 * Constructs a new QueryMasterGroupReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupReq);

                /** QueryMasterGroupReq subGroup. */
                public subGroup: string;

                /**
                 * Creates a new QueryMasterGroupReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns QueryMasterGroupReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupReq): trpc.iqun.join_qun_auto_switch.QueryMasterGroupReq;

                /**
                 * Encodes the specified QueryMasterGroupReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.QueryMasterGroupReq.verify|verify} messages.
                 * @param message QueryMasterGroupReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified QueryMasterGroupReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.QueryMasterGroupReq.verify|verify} messages.
                 * @param message QueryMasterGroupReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a QueryMasterGroupReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns QueryMasterGroupReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.QueryMasterGroupReq;

                /**
                 * Decodes a QueryMasterGroupReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns QueryMasterGroupReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.QueryMasterGroupReq;

                /**
                 * Verifies a QueryMasterGroupReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a QueryMasterGroupReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns QueryMasterGroupReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.QueryMasterGroupReq;

                /**
                 * Creates a plain object from a QueryMasterGroupReq message. Also converts values to other types if specified.
                 * @param message QueryMasterGroupReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.QueryMasterGroupReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this QueryMasterGroupReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for QueryMasterGroupReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a QueryMasterGroupRsp. */
            interface IQueryMasterGroupRsp {

                /** QueryMasterGroupRsp masterGroup */
                masterGroup?: (string|null);
            }

            /** Represents a QueryMasterGroupRsp. */
            class QueryMasterGroupRsp implements IQueryMasterGroupRsp {

                /**
                 * Constructs a new QueryMasterGroupRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupRsp);

                /** QueryMasterGroupRsp masterGroup. */
                public masterGroup: string;

                /**
                 * Creates a new QueryMasterGroupRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns QueryMasterGroupRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupRsp): trpc.iqun.join_qun_auto_switch.QueryMasterGroupRsp;

                /**
                 * Encodes the specified QueryMasterGroupRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.QueryMasterGroupRsp.verify|verify} messages.
                 * @param message QueryMasterGroupRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified QueryMasterGroupRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.QueryMasterGroupRsp.verify|verify} messages.
                 * @param message QueryMasterGroupRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IQueryMasterGroupRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a QueryMasterGroupRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns QueryMasterGroupRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.QueryMasterGroupRsp;

                /**
                 * Decodes a QueryMasterGroupRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns QueryMasterGroupRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.QueryMasterGroupRsp;

                /**
                 * Verifies a QueryMasterGroupRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a QueryMasterGroupRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns QueryMasterGroupRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.QueryMasterGroupRsp;

                /**
                 * Creates a plain object from a QueryMasterGroupRsp message. Also converts values to other types if specified.
                 * @param message QueryMasterGroupRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.QueryMasterGroupRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this QueryMasterGroupRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for QueryMasterGroupRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CreateJoinURLReq. */
            interface ICreateJoinURLReq {

                /** CreateJoinURLReq groupId */
                groupId?: (string|null);

                /** CreateJoinURLReq sources */
                sources?: (string[]|null);
            }

            /** Represents a CreateJoinURLReq. */
            class CreateJoinURLReq implements ICreateJoinURLReq {

                /**
                 * Constructs a new CreateJoinURLReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICreateJoinURLReq);

                /** CreateJoinURLReq groupId. */
                public groupId: string;

                /** CreateJoinURLReq sources. */
                public sources: string[];

                /**
                 * Creates a new CreateJoinURLReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CreateJoinURLReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICreateJoinURLReq): trpc.iqun.join_qun_auto_switch.CreateJoinURLReq;

                /**
                 * Encodes the specified CreateJoinURLReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CreateJoinURLReq.verify|verify} messages.
                 * @param message CreateJoinURLReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICreateJoinURLReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CreateJoinURLReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CreateJoinURLReq.verify|verify} messages.
                 * @param message CreateJoinURLReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICreateJoinURLReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CreateJoinURLReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CreateJoinURLReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CreateJoinURLReq;

                /**
                 * Decodes a CreateJoinURLReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CreateJoinURLReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CreateJoinURLReq;

                /**
                 * Verifies a CreateJoinURLReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CreateJoinURLReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CreateJoinURLReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CreateJoinURLReq;

                /**
                 * Creates a plain object from a CreateJoinURLReq message. Also converts values to other types if specified.
                 * @param message CreateJoinURLReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CreateJoinURLReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CreateJoinURLReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CreateJoinURLReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CreateJoinURLRsp. */
            interface ICreateJoinURLRsp {
            }

            /** Represents a CreateJoinURLRsp. */
            class CreateJoinURLRsp implements ICreateJoinURLRsp {

                /**
                 * Constructs a new CreateJoinURLRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.ICreateJoinURLRsp);

                /**
                 * Creates a new CreateJoinURLRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CreateJoinURLRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.ICreateJoinURLRsp): trpc.iqun.join_qun_auto_switch.CreateJoinURLRsp;

                /**
                 * Encodes the specified CreateJoinURLRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CreateJoinURLRsp.verify|verify} messages.
                 * @param message CreateJoinURLRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.ICreateJoinURLRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CreateJoinURLRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.CreateJoinURLRsp.verify|verify} messages.
                 * @param message CreateJoinURLRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.ICreateJoinURLRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CreateJoinURLRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CreateJoinURLRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.CreateJoinURLRsp;

                /**
                 * Decodes a CreateJoinURLRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CreateJoinURLRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.CreateJoinURLRsp;

                /**
                 * Verifies a CreateJoinURLRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CreateJoinURLRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CreateJoinURLRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.CreateJoinURLRsp;

                /**
                 * Creates a plain object from a CreateJoinURLRsp message. Also converts values to other types if specified.
                 * @param message CreateJoinURLRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.CreateJoinURLRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CreateJoinURLRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CreateJoinURLRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RetrieveJoinURLReq. */
            interface IRetrieveJoinURLReq {

                /** RetrieveJoinURLReq groupId */
                groupId?: (string|null);

                /** RetrieveJoinURLReq source */
                source?: (string|null);
            }

            /** Represents a RetrieveJoinURLReq. */
            class RetrieveJoinURLReq implements IRetrieveJoinURLReq {

                /**
                 * Constructs a new RetrieveJoinURLReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLReq);

                /** RetrieveJoinURLReq groupId. */
                public groupId: string;

                /** RetrieveJoinURLReq source. */
                public source: string;

                /**
                 * Creates a new RetrieveJoinURLReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RetrieveJoinURLReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLReq): trpc.iqun.join_qun_auto_switch.RetrieveJoinURLReq;

                /**
                 * Encodes the specified RetrieveJoinURLReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.RetrieveJoinURLReq.verify|verify} messages.
                 * @param message RetrieveJoinURLReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RetrieveJoinURLReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.RetrieveJoinURLReq.verify|verify} messages.
                 * @param message RetrieveJoinURLReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RetrieveJoinURLReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RetrieveJoinURLReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.RetrieveJoinURLReq;

                /**
                 * Decodes a RetrieveJoinURLReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RetrieveJoinURLReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.RetrieveJoinURLReq;

                /**
                 * Verifies a RetrieveJoinURLReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RetrieveJoinURLReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RetrieveJoinURLReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.RetrieveJoinURLReq;

                /**
                 * Creates a plain object from a RetrieveJoinURLReq message. Also converts values to other types if specified.
                 * @param message RetrieveJoinURLReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.RetrieveJoinURLReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RetrieveJoinURLReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RetrieveJoinURLReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RetrieveJoinURLRsp. */
            interface IRetrieveJoinURLRsp {

                /** RetrieveJoinURLRsp url */
                url?: (string|null);
            }

            /** Represents a RetrieveJoinURLRsp. */
            class RetrieveJoinURLRsp implements IRetrieveJoinURLRsp {

                /**
                 * Constructs a new RetrieveJoinURLRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLRsp);

                /** RetrieveJoinURLRsp url. */
                public url: string;

                /**
                 * Creates a new RetrieveJoinURLRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RetrieveJoinURLRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLRsp): trpc.iqun.join_qun_auto_switch.RetrieveJoinURLRsp;

                /**
                 * Encodes the specified RetrieveJoinURLRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.RetrieveJoinURLRsp.verify|verify} messages.
                 * @param message RetrieveJoinURLRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RetrieveJoinURLRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.RetrieveJoinURLRsp.verify|verify} messages.
                 * @param message RetrieveJoinURLRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IRetrieveJoinURLRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RetrieveJoinURLRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RetrieveJoinURLRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.RetrieveJoinURLRsp;

                /**
                 * Decodes a RetrieveJoinURLRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RetrieveJoinURLRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.RetrieveJoinURLRsp;

                /**
                 * Verifies a RetrieveJoinURLRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RetrieveJoinURLRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RetrieveJoinURLRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.RetrieveJoinURLRsp;

                /**
                 * Creates a plain object from a RetrieveJoinURLRsp message. Also converts values to other types if specified.
                 * @param message RetrieveJoinURLRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.RetrieveJoinURLRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RetrieveJoinURLRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RetrieveJoinURLRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RetrieveSubGroupReq. */
            interface IRetrieveSubGroupReq {

                /** RetrieveSubGroupReq groupId */
                groupId?: (string|null);

                /** RetrieveSubGroupReq scene */
                scene?: (number|null);
            }

            /** Represents a RetrieveSubGroupReq. */
            class RetrieveSubGroupReq implements IRetrieveSubGroupReq {

                /**
                 * Constructs a new RetrieveSubGroupReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupReq);

                /** RetrieveSubGroupReq groupId. */
                public groupId: string;

                /** RetrieveSubGroupReq scene. */
                public scene: number;

                /**
                 * Creates a new RetrieveSubGroupReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RetrieveSubGroupReq instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupReq): trpc.iqun.join_qun_auto_switch.RetrieveSubGroupReq;

                /**
                 * Encodes the specified RetrieveSubGroupReq message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.RetrieveSubGroupReq.verify|verify} messages.
                 * @param message RetrieveSubGroupReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RetrieveSubGroupReq message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.RetrieveSubGroupReq.verify|verify} messages.
                 * @param message RetrieveSubGroupReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RetrieveSubGroupReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RetrieveSubGroupReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.RetrieveSubGroupReq;

                /**
                 * Decodes a RetrieveSubGroupReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RetrieveSubGroupReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.RetrieveSubGroupReq;

                /**
                 * Verifies a RetrieveSubGroupReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RetrieveSubGroupReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RetrieveSubGroupReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.RetrieveSubGroupReq;

                /**
                 * Creates a plain object from a RetrieveSubGroupReq message. Also converts values to other types if specified.
                 * @param message RetrieveSubGroupReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.RetrieveSubGroupReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RetrieveSubGroupReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RetrieveSubGroupReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** RetrieveScene enum. */
            enum RetrieveScene {
                SEARCH_SCENE = 0,
                PROFILE_SCENE = 1
            }

            /** Properties of a RetrieveSubGroupRsp. */
            interface IRetrieveSubGroupRsp {

                /** RetrieveSubGroupRsp groupId */
                groupId?: (string|null);

                /** RetrieveSubGroupRsp groupName */
                groupName?: (string|null);

                /** RetrieveSubGroupRsp memberNum */
                memberNum?: (number|null);

                /** RetrieveSubGroupRsp memberMaxNum */
                memberMaxNum?: (number|null);

                /** RetrieveSubGroupRsp groupFace */
                groupFace?: (string|null);

                /** RetrieveSubGroupRsp authSign */
                authSign?: (string|null);
            }

            /** Represents a RetrieveSubGroupRsp. */
            class RetrieveSubGroupRsp implements IRetrieveSubGroupRsp {

                /**
                 * Constructs a new RetrieveSubGroupRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupRsp);

                /** RetrieveSubGroupRsp groupId. */
                public groupId: string;

                /** RetrieveSubGroupRsp groupName. */
                public groupName: string;

                /** RetrieveSubGroupRsp memberNum. */
                public memberNum: number;

                /** RetrieveSubGroupRsp memberMaxNum. */
                public memberMaxNum: number;

                /** RetrieveSubGroupRsp groupFace. */
                public groupFace: string;

                /** RetrieveSubGroupRsp authSign. */
                public authSign: string;

                /**
                 * Creates a new RetrieveSubGroupRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RetrieveSubGroupRsp instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupRsp): trpc.iqun.join_qun_auto_switch.RetrieveSubGroupRsp;

                /**
                 * Encodes the specified RetrieveSubGroupRsp message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.RetrieveSubGroupRsp.verify|verify} messages.
                 * @param message RetrieveSubGroupRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RetrieveSubGroupRsp message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.RetrieveSubGroupRsp.verify|verify} messages.
                 * @param message RetrieveSubGroupRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IRetrieveSubGroupRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RetrieveSubGroupRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RetrieveSubGroupRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.RetrieveSubGroupRsp;

                /**
                 * Decodes a RetrieveSubGroupRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RetrieveSubGroupRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.RetrieveSubGroupRsp;

                /**
                 * Verifies a RetrieveSubGroupRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RetrieveSubGroupRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RetrieveSubGroupRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.RetrieveSubGroupRsp;

                /**
                 * Creates a plain object from a RetrieveSubGroupRsp message. Also converts values to other types if specified.
                 * @param message RetrieveSubGroupRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.RetrieveSubGroupRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RetrieveSubGroupRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RetrieveSubGroupRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Group. */
            interface IGroup {

                /** Group id */
                id?: (string|null);

                /** Group name */
                name?: (string|null);

                /** Group memberNum */
                memberNum?: (number|Long|null);

                /** Group memberMaxNum */
                memberMaxNum?: (number|Long|null);
            }

            /** Represents a Group. */
            class Group implements IGroup {

                /**
                 * Constructs a new Group.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.iqun.join_qun_auto_switch.IGroup);

                /** Group id. */
                public id: string;

                /** Group name. */
                public name: string;

                /** Group memberNum. */
                public memberNum: (number|Long);

                /** Group memberMaxNum. */
                public memberMaxNum: (number|Long);

                /**
                 * Creates a new Group instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Group instance
                 */
                public static create(properties?: trpc.iqun.join_qun_auto_switch.IGroup): trpc.iqun.join_qun_auto_switch.Group;

                /**
                 * Encodes the specified Group message. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.Group.verify|verify} messages.
                 * @param message Group message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.iqun.join_qun_auto_switch.IGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Group message, length delimited. Does not implicitly {@link trpc.iqun.join_qun_auto_switch.Group.verify|verify} messages.
                 * @param message Group message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.iqun.join_qun_auto_switch.IGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Group message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Group
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.iqun.join_qun_auto_switch.Group;

                /**
                 * Decodes a Group message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Group
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.iqun.join_qun_auto_switch.Group;

                /**
                 * Verifies a Group message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Group message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Group
                 */
                public static fromObject(object: { [k: string]: any }): trpc.iqun.join_qun_auto_switch.Group;

                /**
                 * Creates a plain object from a Group message. Also converts values to other types if specified.
                 * @param message Group
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.iqun.join_qun_auto_switch.Group, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Group to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Group
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }
    }
}

/** Namespace validate. */
export namespace validate {

    /** Properties of a FieldRules. */
    interface IFieldRules {

        /** FieldRules message */
        message?: (validate.IMessageRules|null);

        /** FieldRules float */
        float?: (validate.IFloatRules|null);

        /** FieldRules double */
        double?: (validate.IDoubleRules|null);

        /** FieldRules int32 */
        int32?: (validate.IInt32Rules|null);

        /** FieldRules int64 */
        int64?: (validate.IInt64Rules|null);

        /** FieldRules uint32 */
        uint32?: (validate.IUInt32Rules|null);

        /** FieldRules uint64 */
        uint64?: (validate.IUInt64Rules|null);

        /** FieldRules sint32 */
        sint32?: (validate.ISInt32Rules|null);

        /** FieldRules sint64 */
        sint64?: (validate.ISInt64Rules|null);

        /** FieldRules fixed32 */
        fixed32?: (validate.IFixed32Rules|null);

        /** FieldRules fixed64 */
        fixed64?: (validate.IFixed64Rules|null);

        /** FieldRules sfixed32 */
        sfixed32?: (validate.ISFixed32Rules|null);

        /** FieldRules sfixed64 */
        sfixed64?: (validate.ISFixed64Rules|null);

        /** FieldRules bool */
        bool?: (validate.IBoolRules|null);

        /** FieldRules string */
        string?: (validate.IStringRules|null);

        /** FieldRules bytes */
        bytes?: (validate.IBytesRules|null);

        /** FieldRules enum */
        "enum"?: (validate.IEnumRules|null);

        /** FieldRules repeated */
        repeated?: (validate.IRepeatedRules|null);

        /** FieldRules map */
        map?: (validate.IMapRules|null);

        /** FieldRules any */
        any?: (validate.IAnyRules|null);

        /** FieldRules duration */
        duration?: (validate.IDurationRules|null);

        /** FieldRules timestamp */
        timestamp?: (validate.ITimestampRules|null);
    }

    /** Represents a FieldRules. */
    class FieldRules implements IFieldRules {

        /**
         * Constructs a new FieldRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IFieldRules);

        /** FieldRules message. */
        public message?: (validate.IMessageRules|null);

        /** FieldRules float. */
        public float?: (validate.IFloatRules|null);

        /** FieldRules double. */
        public double?: (validate.IDoubleRules|null);

        /** FieldRules int32. */
        public int32?: (validate.IInt32Rules|null);

        /** FieldRules int64. */
        public int64?: (validate.IInt64Rules|null);

        /** FieldRules uint32. */
        public uint32?: (validate.IUInt32Rules|null);

        /** FieldRules uint64. */
        public uint64?: (validate.IUInt64Rules|null);

        /** FieldRules sint32. */
        public sint32?: (validate.ISInt32Rules|null);

        /** FieldRules sint64. */
        public sint64?: (validate.ISInt64Rules|null);

        /** FieldRules fixed32. */
        public fixed32?: (validate.IFixed32Rules|null);

        /** FieldRules fixed64. */
        public fixed64?: (validate.IFixed64Rules|null);

        /** FieldRules sfixed32. */
        public sfixed32?: (validate.ISFixed32Rules|null);

        /** FieldRules sfixed64. */
        public sfixed64?: (validate.ISFixed64Rules|null);

        /** FieldRules bool. */
        public bool?: (validate.IBoolRules|null);

        /** FieldRules string. */
        public string?: (validate.IStringRules|null);

        /** FieldRules bytes. */
        public bytes?: (validate.IBytesRules|null);

        /** FieldRules enum. */
        public enum?: (validate.IEnumRules|null);

        /** FieldRules repeated. */
        public repeated?: (validate.IRepeatedRules|null);

        /** FieldRules map. */
        public map?: (validate.IMapRules|null);

        /** FieldRules any. */
        public any?: (validate.IAnyRules|null);

        /** FieldRules duration. */
        public duration?: (validate.IDurationRules|null);

        /** FieldRules timestamp. */
        public timestamp?: (validate.ITimestampRules|null);

        /** FieldRules type. */
        public type?: ("float"|"double"|"int32"|"int64"|"uint32"|"uint64"|"sint32"|"sint64"|"fixed32"|"fixed64"|"sfixed32"|"sfixed64"|"bool"|"string"|"bytes"|"enum"|"repeated"|"map"|"any"|"duration"|"timestamp");

        /**
         * Creates a new FieldRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FieldRules instance
         */
        public static create(properties?: validate.IFieldRules): validate.FieldRules;

        /**
         * Encodes the specified FieldRules message. Does not implicitly {@link validate.FieldRules.verify|verify} messages.
         * @param message FieldRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IFieldRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FieldRules message, length delimited. Does not implicitly {@link validate.FieldRules.verify|verify} messages.
         * @param message FieldRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IFieldRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FieldRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FieldRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.FieldRules;

        /**
         * Decodes a FieldRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FieldRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.FieldRules;

        /**
         * Verifies a FieldRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FieldRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FieldRules
         */
        public static fromObject(object: { [k: string]: any }): validate.FieldRules;

        /**
         * Creates a plain object from a FieldRules message. Also converts values to other types if specified.
         * @param message FieldRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.FieldRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FieldRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FieldRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FloatRules. */
    interface IFloatRules {

        /** FloatRules const */
        "const"?: (number|null);

        /** FloatRules lt */
        lt?: (number|null);

        /** FloatRules lte */
        lte?: (number|null);

        /** FloatRules gt */
        gt?: (number|null);

        /** FloatRules gte */
        gte?: (number|null);

        /** FloatRules in */
        "in"?: (number[]|null);

        /** FloatRules notIn */
        notIn?: (number[]|null);

        /** FloatRules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a FloatRules. */
    class FloatRules implements IFloatRules {

        /**
         * Constructs a new FloatRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IFloatRules);

        /** FloatRules const. */
        public const: number;

        /** FloatRules lt. */
        public lt: number;

        /** FloatRules lte. */
        public lte: number;

        /** FloatRules gt. */
        public gt: number;

        /** FloatRules gte. */
        public gte: number;

        /** FloatRules in. */
        public in: number[];

        /** FloatRules notIn. */
        public notIn: number[];

        /** FloatRules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new FloatRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FloatRules instance
         */
        public static create(properties?: validate.IFloatRules): validate.FloatRules;

        /**
         * Encodes the specified FloatRules message. Does not implicitly {@link validate.FloatRules.verify|verify} messages.
         * @param message FloatRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IFloatRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FloatRules message, length delimited. Does not implicitly {@link validate.FloatRules.verify|verify} messages.
         * @param message FloatRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IFloatRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FloatRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FloatRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.FloatRules;

        /**
         * Decodes a FloatRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FloatRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.FloatRules;

        /**
         * Verifies a FloatRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FloatRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FloatRules
         */
        public static fromObject(object: { [k: string]: any }): validate.FloatRules;

        /**
         * Creates a plain object from a FloatRules message. Also converts values to other types if specified.
         * @param message FloatRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.FloatRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FloatRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FloatRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DoubleRules. */
    interface IDoubleRules {

        /** DoubleRules const */
        "const"?: (number|null);

        /** DoubleRules lt */
        lt?: (number|null);

        /** DoubleRules lte */
        lte?: (number|null);

        /** DoubleRules gt */
        gt?: (number|null);

        /** DoubleRules gte */
        gte?: (number|null);

        /** DoubleRules in */
        "in"?: (number[]|null);

        /** DoubleRules notIn */
        notIn?: (number[]|null);

        /** DoubleRules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a DoubleRules. */
    class DoubleRules implements IDoubleRules {

        /**
         * Constructs a new DoubleRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IDoubleRules);

        /** DoubleRules const. */
        public const: number;

        /** DoubleRules lt. */
        public lt: number;

        /** DoubleRules lte. */
        public lte: number;

        /** DoubleRules gt. */
        public gt: number;

        /** DoubleRules gte. */
        public gte: number;

        /** DoubleRules in. */
        public in: number[];

        /** DoubleRules notIn. */
        public notIn: number[];

        /** DoubleRules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new DoubleRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DoubleRules instance
         */
        public static create(properties?: validate.IDoubleRules): validate.DoubleRules;

        /**
         * Encodes the specified DoubleRules message. Does not implicitly {@link validate.DoubleRules.verify|verify} messages.
         * @param message DoubleRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IDoubleRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DoubleRules message, length delimited. Does not implicitly {@link validate.DoubleRules.verify|verify} messages.
         * @param message DoubleRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IDoubleRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DoubleRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DoubleRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.DoubleRules;

        /**
         * Decodes a DoubleRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DoubleRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.DoubleRules;

        /**
         * Verifies a DoubleRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DoubleRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DoubleRules
         */
        public static fromObject(object: { [k: string]: any }): validate.DoubleRules;

        /**
         * Creates a plain object from a DoubleRules message. Also converts values to other types if specified.
         * @param message DoubleRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.DoubleRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DoubleRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DoubleRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an Int32Rules. */
    interface IInt32Rules {

        /** Int32Rules const */
        "const"?: (number|null);

        /** Int32Rules lt */
        lt?: (number|null);

        /** Int32Rules lte */
        lte?: (number|null);

        /** Int32Rules gt */
        gt?: (number|null);

        /** Int32Rules gte */
        gte?: (number|null);

        /** Int32Rules in */
        "in"?: (number[]|null);

        /** Int32Rules notIn */
        notIn?: (number[]|null);

        /** Int32Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents an Int32Rules. */
    class Int32Rules implements IInt32Rules {

        /**
         * Constructs a new Int32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IInt32Rules);

        /** Int32Rules const. */
        public const: number;

        /** Int32Rules lt. */
        public lt: number;

        /** Int32Rules lte. */
        public lte: number;

        /** Int32Rules gt. */
        public gt: number;

        /** Int32Rules gte. */
        public gte: number;

        /** Int32Rules in. */
        public in: number[];

        /** Int32Rules notIn. */
        public notIn: number[];

        /** Int32Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new Int32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Int32Rules instance
         */
        public static create(properties?: validate.IInt32Rules): validate.Int32Rules;

        /**
         * Encodes the specified Int32Rules message. Does not implicitly {@link validate.Int32Rules.verify|verify} messages.
         * @param message Int32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Int32Rules message, length delimited. Does not implicitly {@link validate.Int32Rules.verify|verify} messages.
         * @param message Int32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Int32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Int32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.Int32Rules;

        /**
         * Decodes an Int32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Int32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.Int32Rules;

        /**
         * Verifies an Int32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an Int32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Int32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.Int32Rules;

        /**
         * Creates a plain object from an Int32Rules message. Also converts values to other types if specified.
         * @param message Int32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.Int32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Int32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Int32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an Int64Rules. */
    interface IInt64Rules {

        /** Int64Rules const */
        "const"?: (number|Long|null);

        /** Int64Rules lt */
        lt?: (number|Long|null);

        /** Int64Rules lte */
        lte?: (number|Long|null);

        /** Int64Rules gt */
        gt?: (number|Long|null);

        /** Int64Rules gte */
        gte?: (number|Long|null);

        /** Int64Rules in */
        "in"?: ((number|Long)[]|null);

        /** Int64Rules notIn */
        notIn?: ((number|Long)[]|null);

        /** Int64Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents an Int64Rules. */
    class Int64Rules implements IInt64Rules {

        /**
         * Constructs a new Int64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IInt64Rules);

        /** Int64Rules const. */
        public const: (number|Long);

        /** Int64Rules lt. */
        public lt: (number|Long);

        /** Int64Rules lte. */
        public lte: (number|Long);

        /** Int64Rules gt. */
        public gt: (number|Long);

        /** Int64Rules gte. */
        public gte: (number|Long);

        /** Int64Rules in. */
        public in: (number|Long)[];

        /** Int64Rules notIn. */
        public notIn: (number|Long)[];

        /** Int64Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new Int64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Int64Rules instance
         */
        public static create(properties?: validate.IInt64Rules): validate.Int64Rules;

        /**
         * Encodes the specified Int64Rules message. Does not implicitly {@link validate.Int64Rules.verify|verify} messages.
         * @param message Int64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Int64Rules message, length delimited. Does not implicitly {@link validate.Int64Rules.verify|verify} messages.
         * @param message Int64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Int64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Int64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.Int64Rules;

        /**
         * Decodes an Int64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Int64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.Int64Rules;

        /**
         * Verifies an Int64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an Int64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Int64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.Int64Rules;

        /**
         * Creates a plain object from an Int64Rules message. Also converts values to other types if specified.
         * @param message Int64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.Int64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Int64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Int64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a UInt32Rules. */
    interface IUInt32Rules {

        /** UInt32Rules const */
        "const"?: (number|null);

        /** UInt32Rules lt */
        lt?: (number|null);

        /** UInt32Rules lte */
        lte?: (number|null);

        /** UInt32Rules gt */
        gt?: (number|null);

        /** UInt32Rules gte */
        gte?: (number|null);

        /** UInt32Rules in */
        "in"?: (number[]|null);

        /** UInt32Rules notIn */
        notIn?: (number[]|null);

        /** UInt32Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a UInt32Rules. */
    class UInt32Rules implements IUInt32Rules {

        /**
         * Constructs a new UInt32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IUInt32Rules);

        /** UInt32Rules const. */
        public const: number;

        /** UInt32Rules lt. */
        public lt: number;

        /** UInt32Rules lte. */
        public lte: number;

        /** UInt32Rules gt. */
        public gt: number;

        /** UInt32Rules gte. */
        public gte: number;

        /** UInt32Rules in. */
        public in: number[];

        /** UInt32Rules notIn. */
        public notIn: number[];

        /** UInt32Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new UInt32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UInt32Rules instance
         */
        public static create(properties?: validate.IUInt32Rules): validate.UInt32Rules;

        /**
         * Encodes the specified UInt32Rules message. Does not implicitly {@link validate.UInt32Rules.verify|verify} messages.
         * @param message UInt32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IUInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UInt32Rules message, length delimited. Does not implicitly {@link validate.UInt32Rules.verify|verify} messages.
         * @param message UInt32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IUInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UInt32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UInt32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.UInt32Rules;

        /**
         * Decodes a UInt32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UInt32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.UInt32Rules;

        /**
         * Verifies a UInt32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UInt32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UInt32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.UInt32Rules;

        /**
         * Creates a plain object from a UInt32Rules message. Also converts values to other types if specified.
         * @param message UInt32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.UInt32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UInt32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for UInt32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a UInt64Rules. */
    interface IUInt64Rules {

        /** UInt64Rules const */
        "const"?: (number|Long|null);

        /** UInt64Rules lt */
        lt?: (number|Long|null);

        /** UInt64Rules lte */
        lte?: (number|Long|null);

        /** UInt64Rules gt */
        gt?: (number|Long|null);

        /** UInt64Rules gte */
        gte?: (number|Long|null);

        /** UInt64Rules in */
        "in"?: ((number|Long)[]|null);

        /** UInt64Rules notIn */
        notIn?: ((number|Long)[]|null);

        /** UInt64Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a UInt64Rules. */
    class UInt64Rules implements IUInt64Rules {

        /**
         * Constructs a new UInt64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IUInt64Rules);

        /** UInt64Rules const. */
        public const: (number|Long);

        /** UInt64Rules lt. */
        public lt: (number|Long);

        /** UInt64Rules lte. */
        public lte: (number|Long);

        /** UInt64Rules gt. */
        public gt: (number|Long);

        /** UInt64Rules gte. */
        public gte: (number|Long);

        /** UInt64Rules in. */
        public in: (number|Long)[];

        /** UInt64Rules notIn. */
        public notIn: (number|Long)[];

        /** UInt64Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new UInt64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UInt64Rules instance
         */
        public static create(properties?: validate.IUInt64Rules): validate.UInt64Rules;

        /**
         * Encodes the specified UInt64Rules message. Does not implicitly {@link validate.UInt64Rules.verify|verify} messages.
         * @param message UInt64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IUInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UInt64Rules message, length delimited. Does not implicitly {@link validate.UInt64Rules.verify|verify} messages.
         * @param message UInt64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IUInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UInt64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UInt64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.UInt64Rules;

        /**
         * Decodes a UInt64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UInt64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.UInt64Rules;

        /**
         * Verifies a UInt64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UInt64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UInt64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.UInt64Rules;

        /**
         * Creates a plain object from a UInt64Rules message. Also converts values to other types if specified.
         * @param message UInt64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.UInt64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UInt64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for UInt64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SInt32Rules. */
    interface ISInt32Rules {

        /** SInt32Rules const */
        "const"?: (number|null);

        /** SInt32Rules lt */
        lt?: (number|null);

        /** SInt32Rules lte */
        lte?: (number|null);

        /** SInt32Rules gt */
        gt?: (number|null);

        /** SInt32Rules gte */
        gte?: (number|null);

        /** SInt32Rules in */
        "in"?: (number[]|null);

        /** SInt32Rules notIn */
        notIn?: (number[]|null);

        /** SInt32Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a SInt32Rules. */
    class SInt32Rules implements ISInt32Rules {

        /**
         * Constructs a new SInt32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ISInt32Rules);

        /** SInt32Rules const. */
        public const: number;

        /** SInt32Rules lt. */
        public lt: number;

        /** SInt32Rules lte. */
        public lte: number;

        /** SInt32Rules gt. */
        public gt: number;

        /** SInt32Rules gte. */
        public gte: number;

        /** SInt32Rules in. */
        public in: number[];

        /** SInt32Rules notIn. */
        public notIn: number[];

        /** SInt32Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new SInt32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SInt32Rules instance
         */
        public static create(properties?: validate.ISInt32Rules): validate.SInt32Rules;

        /**
         * Encodes the specified SInt32Rules message. Does not implicitly {@link validate.SInt32Rules.verify|verify} messages.
         * @param message SInt32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ISInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SInt32Rules message, length delimited. Does not implicitly {@link validate.SInt32Rules.verify|verify} messages.
         * @param message SInt32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ISInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SInt32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SInt32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.SInt32Rules;

        /**
         * Decodes a SInt32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SInt32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.SInt32Rules;

        /**
         * Verifies a SInt32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SInt32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SInt32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.SInt32Rules;

        /**
         * Creates a plain object from a SInt32Rules message. Also converts values to other types if specified.
         * @param message SInt32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.SInt32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SInt32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SInt32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SInt64Rules. */
    interface ISInt64Rules {

        /** SInt64Rules const */
        "const"?: (number|Long|null);

        /** SInt64Rules lt */
        lt?: (number|Long|null);

        /** SInt64Rules lte */
        lte?: (number|Long|null);

        /** SInt64Rules gt */
        gt?: (number|Long|null);

        /** SInt64Rules gte */
        gte?: (number|Long|null);

        /** SInt64Rules in */
        "in"?: ((number|Long)[]|null);

        /** SInt64Rules notIn */
        notIn?: ((number|Long)[]|null);

        /** SInt64Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a SInt64Rules. */
    class SInt64Rules implements ISInt64Rules {

        /**
         * Constructs a new SInt64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ISInt64Rules);

        /** SInt64Rules const. */
        public const: (number|Long);

        /** SInt64Rules lt. */
        public lt: (number|Long);

        /** SInt64Rules lte. */
        public lte: (number|Long);

        /** SInt64Rules gt. */
        public gt: (number|Long);

        /** SInt64Rules gte. */
        public gte: (number|Long);

        /** SInt64Rules in. */
        public in: (number|Long)[];

        /** SInt64Rules notIn. */
        public notIn: (number|Long)[];

        /** SInt64Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new SInt64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SInt64Rules instance
         */
        public static create(properties?: validate.ISInt64Rules): validate.SInt64Rules;

        /**
         * Encodes the specified SInt64Rules message. Does not implicitly {@link validate.SInt64Rules.verify|verify} messages.
         * @param message SInt64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ISInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SInt64Rules message, length delimited. Does not implicitly {@link validate.SInt64Rules.verify|verify} messages.
         * @param message SInt64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ISInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SInt64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SInt64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.SInt64Rules;

        /**
         * Decodes a SInt64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SInt64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.SInt64Rules;

        /**
         * Verifies a SInt64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SInt64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SInt64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.SInt64Rules;

        /**
         * Creates a plain object from a SInt64Rules message. Also converts values to other types if specified.
         * @param message SInt64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.SInt64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SInt64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SInt64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Fixed32Rules. */
    interface IFixed32Rules {

        /** Fixed32Rules const */
        "const"?: (number|null);

        /** Fixed32Rules lt */
        lt?: (number|null);

        /** Fixed32Rules lte */
        lte?: (number|null);

        /** Fixed32Rules gt */
        gt?: (number|null);

        /** Fixed32Rules gte */
        gte?: (number|null);

        /** Fixed32Rules in */
        "in"?: (number[]|null);

        /** Fixed32Rules notIn */
        notIn?: (number[]|null);

        /** Fixed32Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a Fixed32Rules. */
    class Fixed32Rules implements IFixed32Rules {

        /**
         * Constructs a new Fixed32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IFixed32Rules);

        /** Fixed32Rules const. */
        public const: number;

        /** Fixed32Rules lt. */
        public lt: number;

        /** Fixed32Rules lte. */
        public lte: number;

        /** Fixed32Rules gt. */
        public gt: number;

        /** Fixed32Rules gte. */
        public gte: number;

        /** Fixed32Rules in. */
        public in: number[];

        /** Fixed32Rules notIn. */
        public notIn: number[];

        /** Fixed32Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new Fixed32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Fixed32Rules instance
         */
        public static create(properties?: validate.IFixed32Rules): validate.Fixed32Rules;

        /**
         * Encodes the specified Fixed32Rules message. Does not implicitly {@link validate.Fixed32Rules.verify|verify} messages.
         * @param message Fixed32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IFixed32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Fixed32Rules message, length delimited. Does not implicitly {@link validate.Fixed32Rules.verify|verify} messages.
         * @param message Fixed32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IFixed32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Fixed32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Fixed32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.Fixed32Rules;

        /**
         * Decodes a Fixed32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Fixed32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.Fixed32Rules;

        /**
         * Verifies a Fixed32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Fixed32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Fixed32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.Fixed32Rules;

        /**
         * Creates a plain object from a Fixed32Rules message. Also converts values to other types if specified.
         * @param message Fixed32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.Fixed32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Fixed32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Fixed32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Fixed64Rules. */
    interface IFixed64Rules {

        /** Fixed64Rules const */
        "const"?: (number|Long|null);

        /** Fixed64Rules lt */
        lt?: (number|Long|null);

        /** Fixed64Rules lte */
        lte?: (number|Long|null);

        /** Fixed64Rules gt */
        gt?: (number|Long|null);

        /** Fixed64Rules gte */
        gte?: (number|Long|null);

        /** Fixed64Rules in */
        "in"?: ((number|Long)[]|null);

        /** Fixed64Rules notIn */
        notIn?: ((number|Long)[]|null);

        /** Fixed64Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a Fixed64Rules. */
    class Fixed64Rules implements IFixed64Rules {

        /**
         * Constructs a new Fixed64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IFixed64Rules);

        /** Fixed64Rules const. */
        public const: (number|Long);

        /** Fixed64Rules lt. */
        public lt: (number|Long);

        /** Fixed64Rules lte. */
        public lte: (number|Long);

        /** Fixed64Rules gt. */
        public gt: (number|Long);

        /** Fixed64Rules gte. */
        public gte: (number|Long);

        /** Fixed64Rules in. */
        public in: (number|Long)[];

        /** Fixed64Rules notIn. */
        public notIn: (number|Long)[];

        /** Fixed64Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new Fixed64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Fixed64Rules instance
         */
        public static create(properties?: validate.IFixed64Rules): validate.Fixed64Rules;

        /**
         * Encodes the specified Fixed64Rules message. Does not implicitly {@link validate.Fixed64Rules.verify|verify} messages.
         * @param message Fixed64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IFixed64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Fixed64Rules message, length delimited. Does not implicitly {@link validate.Fixed64Rules.verify|verify} messages.
         * @param message Fixed64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IFixed64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Fixed64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Fixed64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.Fixed64Rules;

        /**
         * Decodes a Fixed64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Fixed64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.Fixed64Rules;

        /**
         * Verifies a Fixed64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Fixed64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Fixed64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.Fixed64Rules;

        /**
         * Creates a plain object from a Fixed64Rules message. Also converts values to other types if specified.
         * @param message Fixed64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.Fixed64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Fixed64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Fixed64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SFixed32Rules. */
    interface ISFixed32Rules {

        /** SFixed32Rules const */
        "const"?: (number|null);

        /** SFixed32Rules lt */
        lt?: (number|null);

        /** SFixed32Rules lte */
        lte?: (number|null);

        /** SFixed32Rules gt */
        gt?: (number|null);

        /** SFixed32Rules gte */
        gte?: (number|null);

        /** SFixed32Rules in */
        "in"?: (number[]|null);

        /** SFixed32Rules notIn */
        notIn?: (number[]|null);

        /** SFixed32Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a SFixed32Rules. */
    class SFixed32Rules implements ISFixed32Rules {

        /**
         * Constructs a new SFixed32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ISFixed32Rules);

        /** SFixed32Rules const. */
        public const: number;

        /** SFixed32Rules lt. */
        public lt: number;

        /** SFixed32Rules lte. */
        public lte: number;

        /** SFixed32Rules gt. */
        public gt: number;

        /** SFixed32Rules gte. */
        public gte: number;

        /** SFixed32Rules in. */
        public in: number[];

        /** SFixed32Rules notIn. */
        public notIn: number[];

        /** SFixed32Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new SFixed32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SFixed32Rules instance
         */
        public static create(properties?: validate.ISFixed32Rules): validate.SFixed32Rules;

        /**
         * Encodes the specified SFixed32Rules message. Does not implicitly {@link validate.SFixed32Rules.verify|verify} messages.
         * @param message SFixed32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ISFixed32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SFixed32Rules message, length delimited. Does not implicitly {@link validate.SFixed32Rules.verify|verify} messages.
         * @param message SFixed32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ISFixed32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SFixed32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SFixed32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.SFixed32Rules;

        /**
         * Decodes a SFixed32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SFixed32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.SFixed32Rules;

        /**
         * Verifies a SFixed32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SFixed32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SFixed32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.SFixed32Rules;

        /**
         * Creates a plain object from a SFixed32Rules message. Also converts values to other types if specified.
         * @param message SFixed32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.SFixed32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SFixed32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SFixed32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SFixed64Rules. */
    interface ISFixed64Rules {

        /** SFixed64Rules const */
        "const"?: (number|Long|null);

        /** SFixed64Rules lt */
        lt?: (number|Long|null);

        /** SFixed64Rules lte */
        lte?: (number|Long|null);

        /** SFixed64Rules gt */
        gt?: (number|Long|null);

        /** SFixed64Rules gte */
        gte?: (number|Long|null);

        /** SFixed64Rules in */
        "in"?: ((number|Long)[]|null);

        /** SFixed64Rules notIn */
        notIn?: ((number|Long)[]|null);

        /** SFixed64Rules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a SFixed64Rules. */
    class SFixed64Rules implements ISFixed64Rules {

        /**
         * Constructs a new SFixed64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ISFixed64Rules);

        /** SFixed64Rules const. */
        public const: (number|Long);

        /** SFixed64Rules lt. */
        public lt: (number|Long);

        /** SFixed64Rules lte. */
        public lte: (number|Long);

        /** SFixed64Rules gt. */
        public gt: (number|Long);

        /** SFixed64Rules gte. */
        public gte: (number|Long);

        /** SFixed64Rules in. */
        public in: (number|Long)[];

        /** SFixed64Rules notIn. */
        public notIn: (number|Long)[];

        /** SFixed64Rules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new SFixed64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SFixed64Rules instance
         */
        public static create(properties?: validate.ISFixed64Rules): validate.SFixed64Rules;

        /**
         * Encodes the specified SFixed64Rules message. Does not implicitly {@link validate.SFixed64Rules.verify|verify} messages.
         * @param message SFixed64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ISFixed64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SFixed64Rules message, length delimited. Does not implicitly {@link validate.SFixed64Rules.verify|verify} messages.
         * @param message SFixed64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ISFixed64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SFixed64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SFixed64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.SFixed64Rules;

        /**
         * Decodes a SFixed64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SFixed64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.SFixed64Rules;

        /**
         * Verifies a SFixed64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SFixed64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SFixed64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.SFixed64Rules;

        /**
         * Creates a plain object from a SFixed64Rules message. Also converts values to other types if specified.
         * @param message SFixed64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.SFixed64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SFixed64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SFixed64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a BoolRules. */
    interface IBoolRules {

        /** BoolRules const */
        "const"?: (boolean|null);
    }

    /** Represents a BoolRules. */
    class BoolRules implements IBoolRules {

        /**
         * Constructs a new BoolRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IBoolRules);

        /** BoolRules const. */
        public const: boolean;

        /**
         * Creates a new BoolRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BoolRules instance
         */
        public static create(properties?: validate.IBoolRules): validate.BoolRules;

        /**
         * Encodes the specified BoolRules message. Does not implicitly {@link validate.BoolRules.verify|verify} messages.
         * @param message BoolRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IBoolRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified BoolRules message, length delimited. Does not implicitly {@link validate.BoolRules.verify|verify} messages.
         * @param message BoolRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IBoolRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BoolRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BoolRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.BoolRules;

        /**
         * Decodes a BoolRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BoolRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.BoolRules;

        /**
         * Verifies a BoolRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a BoolRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns BoolRules
         */
        public static fromObject(object: { [k: string]: any }): validate.BoolRules;

        /**
         * Creates a plain object from a BoolRules message. Also converts values to other types if specified.
         * @param message BoolRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.BoolRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this BoolRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for BoolRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a StringRules. */
    interface IStringRules {

        /** StringRules const */
        "const"?: (string|null);

        /** StringRules len */
        len?: (number|Long|null);

        /** StringRules minLen */
        minLen?: (number|Long|null);

        /** StringRules maxLen */
        maxLen?: (number|Long|null);

        /** StringRules lenBytes */
        lenBytes?: (number|Long|null);

        /** StringRules minBytes */
        minBytes?: (number|Long|null);

        /** StringRules maxBytes */
        maxBytes?: (number|Long|null);

        /** StringRules pattern */
        pattern?: (string|null);

        /** StringRules prefix */
        prefix?: (string|null);

        /** StringRules suffix */
        suffix?: (string|null);

        /** StringRules contains */
        contains?: (string|null);

        /** StringRules notContains */
        notContains?: (string|null);

        /** StringRules in */
        "in"?: (string[]|null);

        /** StringRules notIn */
        notIn?: (string[]|null);

        /** StringRules email */
        email?: (boolean|null);

        /** StringRules hostname */
        hostname?: (boolean|null);

        /** StringRules ip */
        ip?: (boolean|null);

        /** StringRules ipv4 */
        ipv4?: (boolean|null);

        /** StringRules ipv6 */
        ipv6?: (boolean|null);

        /** StringRules uri */
        uri?: (boolean|null);

        /** StringRules uriRef */
        uriRef?: (boolean|null);

        /** StringRules address */
        address?: (boolean|null);

        /** StringRules uuid */
        uuid?: (boolean|null);

        /** StringRules wellKnownRegex */
        wellKnownRegex?: (validate.KnownRegex|null);

        /** StringRules alphabets */
        alphabets?: (boolean|null);

        /** StringRules alphanums */
        alphanums?: (boolean|null);

        /** StringRules lowercase */
        lowercase?: (boolean|null);

        /** StringRules tsecstr */
        tsecstr?: (boolean|null);

        /** StringRules strict */
        strict?: (boolean|null);

        /** StringRules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a StringRules. */
    class StringRules implements IStringRules {

        /**
         * Constructs a new StringRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IStringRules);

        /** StringRules const. */
        public const: string;

        /** StringRules len. */
        public len: (number|Long);

        /** StringRules minLen. */
        public minLen: (number|Long);

        /** StringRules maxLen. */
        public maxLen: (number|Long);

        /** StringRules lenBytes. */
        public lenBytes: (number|Long);

        /** StringRules minBytes. */
        public minBytes: (number|Long);

        /** StringRules maxBytes. */
        public maxBytes: (number|Long);

        /** StringRules pattern. */
        public pattern: string;

        /** StringRules prefix. */
        public prefix: string;

        /** StringRules suffix. */
        public suffix: string;

        /** StringRules contains. */
        public contains: string;

        /** StringRules notContains. */
        public notContains: string;

        /** StringRules in. */
        public in: string[];

        /** StringRules notIn. */
        public notIn: string[];

        /** StringRules email. */
        public email?: (boolean|null);

        /** StringRules hostname. */
        public hostname?: (boolean|null);

        /** StringRules ip. */
        public ip?: (boolean|null);

        /** StringRules ipv4. */
        public ipv4?: (boolean|null);

        /** StringRules ipv6. */
        public ipv6?: (boolean|null);

        /** StringRules uri. */
        public uri?: (boolean|null);

        /** StringRules uriRef. */
        public uriRef?: (boolean|null);

        /** StringRules address. */
        public address?: (boolean|null);

        /** StringRules uuid. */
        public uuid?: (boolean|null);

        /** StringRules wellKnownRegex. */
        public wellKnownRegex?: (validate.KnownRegex|null);

        /** StringRules alphabets. */
        public alphabets?: (boolean|null);

        /** StringRules alphanums. */
        public alphanums?: (boolean|null);

        /** StringRules lowercase. */
        public lowercase?: (boolean|null);

        /** StringRules tsecstr. */
        public tsecstr?: (boolean|null);

        /** StringRules strict. */
        public strict: boolean;

        /** StringRules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /** StringRules wellKnown. */
        public wellKnown?: ("email"|"hostname"|"ip"|"ipv4"|"ipv6"|"uri"|"uriRef"|"address"|"uuid"|"wellKnownRegex"|"alphabets"|"alphanums"|"lowercase"|"tsecstr");

        /**
         * Creates a new StringRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns StringRules instance
         */
        public static create(properties?: validate.IStringRules): validate.StringRules;

        /**
         * Encodes the specified StringRules message. Does not implicitly {@link validate.StringRules.verify|verify} messages.
         * @param message StringRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IStringRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified StringRules message, length delimited. Does not implicitly {@link validate.StringRules.verify|verify} messages.
         * @param message StringRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IStringRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a StringRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns StringRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.StringRules;

        /**
         * Decodes a StringRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns StringRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.StringRules;

        /**
         * Verifies a StringRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a StringRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns StringRules
         */
        public static fromObject(object: { [k: string]: any }): validate.StringRules;

        /**
         * Creates a plain object from a StringRules message. Also converts values to other types if specified.
         * @param message StringRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.StringRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this StringRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for StringRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** KnownRegex enum. */
    enum KnownRegex {
        UNKNOWN = 0,
        HTTP_HEADER_NAME = 1,
        HTTP_HEADER_VALUE = 2
    }

    /** Properties of a BytesRules. */
    interface IBytesRules {

        /** BytesRules const */
        "const"?: (Uint8Array|null);

        /** BytesRules len */
        len?: (number|Long|null);

        /** BytesRules minLen */
        minLen?: (number|Long|null);

        /** BytesRules maxLen */
        maxLen?: (number|Long|null);

        /** BytesRules pattern */
        pattern?: (string|null);

        /** BytesRules prefix */
        prefix?: (Uint8Array|null);

        /** BytesRules suffix */
        suffix?: (Uint8Array|null);

        /** BytesRules contains */
        contains?: (Uint8Array|null);

        /** BytesRules in */
        "in"?: (Uint8Array[]|null);

        /** BytesRules notIn */
        notIn?: (Uint8Array[]|null);

        /** BytesRules ip */
        ip?: (boolean|null);

        /** BytesRules ipv4 */
        ipv4?: (boolean|null);

        /** BytesRules ipv6 */
        ipv6?: (boolean|null);

        /** BytesRules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a BytesRules. */
    class BytesRules implements IBytesRules {

        /**
         * Constructs a new BytesRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IBytesRules);

        /** BytesRules const. */
        public const: Uint8Array;

        /** BytesRules len. */
        public len: (number|Long);

        /** BytesRules minLen. */
        public minLen: (number|Long);

        /** BytesRules maxLen. */
        public maxLen: (number|Long);

        /** BytesRules pattern. */
        public pattern: string;

        /** BytesRules prefix. */
        public prefix: Uint8Array;

        /** BytesRules suffix. */
        public suffix: Uint8Array;

        /** BytesRules contains. */
        public contains: Uint8Array;

        /** BytesRules in. */
        public in: Uint8Array[];

        /** BytesRules notIn. */
        public notIn: Uint8Array[];

        /** BytesRules ip. */
        public ip?: (boolean|null);

        /** BytesRules ipv4. */
        public ipv4?: (boolean|null);

        /** BytesRules ipv6. */
        public ipv6?: (boolean|null);

        /** BytesRules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /** BytesRules wellKnown. */
        public wellKnown?: ("ip"|"ipv4"|"ipv6");

        /**
         * Creates a new BytesRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BytesRules instance
         */
        public static create(properties?: validate.IBytesRules): validate.BytesRules;

        /**
         * Encodes the specified BytesRules message. Does not implicitly {@link validate.BytesRules.verify|verify} messages.
         * @param message BytesRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IBytesRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified BytesRules message, length delimited. Does not implicitly {@link validate.BytesRules.verify|verify} messages.
         * @param message BytesRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IBytesRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BytesRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BytesRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.BytesRules;

        /**
         * Decodes a BytesRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BytesRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.BytesRules;

        /**
         * Verifies a BytesRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a BytesRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns BytesRules
         */
        public static fromObject(object: { [k: string]: any }): validate.BytesRules;

        /**
         * Creates a plain object from a BytesRules message. Also converts values to other types if specified.
         * @param message BytesRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.BytesRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this BytesRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for BytesRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an EnumRules. */
    interface IEnumRules {

        /** EnumRules const */
        "const"?: (number|null);

        /** EnumRules definedOnly */
        definedOnly?: (boolean|null);

        /** EnumRules in */
        "in"?: (number[]|null);

        /** EnumRules notIn */
        notIn?: (number[]|null);
    }

    /** Represents an EnumRules. */
    class EnumRules implements IEnumRules {

        /**
         * Constructs a new EnumRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IEnumRules);

        /** EnumRules const. */
        public const: number;

        /** EnumRules definedOnly. */
        public definedOnly: boolean;

        /** EnumRules in. */
        public in: number[];

        /** EnumRules notIn. */
        public notIn: number[];

        /**
         * Creates a new EnumRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns EnumRules instance
         */
        public static create(properties?: validate.IEnumRules): validate.EnumRules;

        /**
         * Encodes the specified EnumRules message. Does not implicitly {@link validate.EnumRules.verify|verify} messages.
         * @param message EnumRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IEnumRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified EnumRules message, length delimited. Does not implicitly {@link validate.EnumRules.verify|verify} messages.
         * @param message EnumRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IEnumRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EnumRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns EnumRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.EnumRules;

        /**
         * Decodes an EnumRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns EnumRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.EnumRules;

        /**
         * Verifies an EnumRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an EnumRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns EnumRules
         */
        public static fromObject(object: { [k: string]: any }): validate.EnumRules;

        /**
         * Creates a plain object from an EnumRules message. Also converts values to other types if specified.
         * @param message EnumRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.EnumRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this EnumRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for EnumRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MessageRules. */
    interface IMessageRules {

        /** MessageRules skip */
        skip?: (boolean|null);

        /** MessageRules required */
        required?: (boolean|null);
    }

    /** Represents a MessageRules. */
    class MessageRules implements IMessageRules {

        /**
         * Constructs a new MessageRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IMessageRules);

        /** MessageRules skip. */
        public skip: boolean;

        /** MessageRules required. */
        public required: boolean;

        /**
         * Creates a new MessageRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MessageRules instance
         */
        public static create(properties?: validate.IMessageRules): validate.MessageRules;

        /**
         * Encodes the specified MessageRules message. Does not implicitly {@link validate.MessageRules.verify|verify} messages.
         * @param message MessageRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IMessageRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MessageRules message, length delimited. Does not implicitly {@link validate.MessageRules.verify|verify} messages.
         * @param message MessageRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IMessageRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MessageRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MessageRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.MessageRules;

        /**
         * Decodes a MessageRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MessageRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.MessageRules;

        /**
         * Verifies a MessageRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MessageRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MessageRules
         */
        public static fromObject(object: { [k: string]: any }): validate.MessageRules;

        /**
         * Creates a plain object from a MessageRules message. Also converts values to other types if specified.
         * @param message MessageRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.MessageRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MessageRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MessageRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RepeatedRules. */
    interface IRepeatedRules {

        /** RepeatedRules minItems */
        minItems?: (number|Long|null);

        /** RepeatedRules maxItems */
        maxItems?: (number|Long|null);

        /** RepeatedRules unique */
        unique?: (boolean|null);

        /** RepeatedRules items */
        items?: (validate.IFieldRules|null);

        /** RepeatedRules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a RepeatedRules. */
    class RepeatedRules implements IRepeatedRules {

        /**
         * Constructs a new RepeatedRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IRepeatedRules);

        /** RepeatedRules minItems. */
        public minItems: (number|Long);

        /** RepeatedRules maxItems. */
        public maxItems: (number|Long);

        /** RepeatedRules unique. */
        public unique: boolean;

        /** RepeatedRules items. */
        public items?: (validate.IFieldRules|null);

        /** RepeatedRules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new RepeatedRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RepeatedRules instance
         */
        public static create(properties?: validate.IRepeatedRules): validate.RepeatedRules;

        /**
         * Encodes the specified RepeatedRules message. Does not implicitly {@link validate.RepeatedRules.verify|verify} messages.
         * @param message RepeatedRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IRepeatedRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified RepeatedRules message, length delimited. Does not implicitly {@link validate.RepeatedRules.verify|verify} messages.
         * @param message RepeatedRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IRepeatedRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RepeatedRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RepeatedRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.RepeatedRules;

        /**
         * Decodes a RepeatedRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RepeatedRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.RepeatedRules;

        /**
         * Verifies a RepeatedRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a RepeatedRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns RepeatedRules
         */
        public static fromObject(object: { [k: string]: any }): validate.RepeatedRules;

        /**
         * Creates a plain object from a RepeatedRules message. Also converts values to other types if specified.
         * @param message RepeatedRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.RepeatedRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this RepeatedRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for RepeatedRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MapRules. */
    interface IMapRules {

        /** MapRules minPairs */
        minPairs?: (number|Long|null);

        /** MapRules maxPairs */
        maxPairs?: (number|Long|null);

        /** MapRules noSparse */
        noSparse?: (boolean|null);

        /** MapRules keys */
        keys?: (validate.IFieldRules|null);

        /** MapRules values */
        values?: (validate.IFieldRules|null);

        /** MapRules ignoreEmpty */
        ignoreEmpty?: (boolean|null);
    }

    /** Represents a MapRules. */
    class MapRules implements IMapRules {

        /**
         * Constructs a new MapRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IMapRules);

        /** MapRules minPairs. */
        public minPairs: (number|Long);

        /** MapRules maxPairs. */
        public maxPairs: (number|Long);

        /** MapRules noSparse. */
        public noSparse: boolean;

        /** MapRules keys. */
        public keys?: (validate.IFieldRules|null);

        /** MapRules values. */
        public values?: (validate.IFieldRules|null);

        /** MapRules ignoreEmpty. */
        public ignoreEmpty: boolean;

        /**
         * Creates a new MapRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MapRules instance
         */
        public static create(properties?: validate.IMapRules): validate.MapRules;

        /**
         * Encodes the specified MapRules message. Does not implicitly {@link validate.MapRules.verify|verify} messages.
         * @param message MapRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IMapRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MapRules message, length delimited. Does not implicitly {@link validate.MapRules.verify|verify} messages.
         * @param message MapRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IMapRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MapRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MapRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.MapRules;

        /**
         * Decodes a MapRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MapRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.MapRules;

        /**
         * Verifies a MapRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MapRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MapRules
         */
        public static fromObject(object: { [k: string]: any }): validate.MapRules;

        /**
         * Creates a plain object from a MapRules message. Also converts values to other types if specified.
         * @param message MapRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.MapRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MapRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MapRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AnyRules. */
    interface IAnyRules {

        /** AnyRules required */
        required?: (boolean|null);

        /** AnyRules in */
        "in"?: (string[]|null);

        /** AnyRules notIn */
        notIn?: (string[]|null);
    }

    /** Represents an AnyRules. */
    class AnyRules implements IAnyRules {

        /**
         * Constructs a new AnyRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IAnyRules);

        /** AnyRules required. */
        public required: boolean;

        /** AnyRules in. */
        public in: string[];

        /** AnyRules notIn. */
        public notIn: string[];

        /**
         * Creates a new AnyRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns AnyRules instance
         */
        public static create(properties?: validate.IAnyRules): validate.AnyRules;

        /**
         * Encodes the specified AnyRules message. Does not implicitly {@link validate.AnyRules.verify|verify} messages.
         * @param message AnyRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IAnyRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified AnyRules message, length delimited. Does not implicitly {@link validate.AnyRules.verify|verify} messages.
         * @param message AnyRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IAnyRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AnyRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns AnyRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.AnyRules;

        /**
         * Decodes an AnyRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns AnyRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.AnyRules;

        /**
         * Verifies an AnyRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an AnyRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns AnyRules
         */
        public static fromObject(object: { [k: string]: any }): validate.AnyRules;

        /**
         * Creates a plain object from an AnyRules message. Also converts values to other types if specified.
         * @param message AnyRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.AnyRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this AnyRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for AnyRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DurationRules. */
    interface IDurationRules {

        /** DurationRules required */
        required?: (boolean|null);

        /** DurationRules const */
        "const"?: (google.protobuf.IDuration|null);

        /** DurationRules lt */
        lt?: (google.protobuf.IDuration|null);

        /** DurationRules lte */
        lte?: (google.protobuf.IDuration|null);

        /** DurationRules gt */
        gt?: (google.protobuf.IDuration|null);

        /** DurationRules gte */
        gte?: (google.protobuf.IDuration|null);

        /** DurationRules in */
        "in"?: (google.protobuf.IDuration[]|null);

        /** DurationRules notIn */
        notIn?: (google.protobuf.IDuration[]|null);
    }

    /** Represents a DurationRules. */
    class DurationRules implements IDurationRules {

        /**
         * Constructs a new DurationRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IDurationRules);

        /** DurationRules required. */
        public required: boolean;

        /** DurationRules const. */
        public const?: (google.protobuf.IDuration|null);

        /** DurationRules lt. */
        public lt?: (google.protobuf.IDuration|null);

        /** DurationRules lte. */
        public lte?: (google.protobuf.IDuration|null);

        /** DurationRules gt. */
        public gt?: (google.protobuf.IDuration|null);

        /** DurationRules gte. */
        public gte?: (google.protobuf.IDuration|null);

        /** DurationRules in. */
        public in: google.protobuf.IDuration[];

        /** DurationRules notIn. */
        public notIn: google.protobuf.IDuration[];

        /**
         * Creates a new DurationRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DurationRules instance
         */
        public static create(properties?: validate.IDurationRules): validate.DurationRules;

        /**
         * Encodes the specified DurationRules message. Does not implicitly {@link validate.DurationRules.verify|verify} messages.
         * @param message DurationRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IDurationRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DurationRules message, length delimited. Does not implicitly {@link validate.DurationRules.verify|verify} messages.
         * @param message DurationRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IDurationRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DurationRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DurationRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.DurationRules;

        /**
         * Decodes a DurationRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DurationRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.DurationRules;

        /**
         * Verifies a DurationRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DurationRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DurationRules
         */
        public static fromObject(object: { [k: string]: any }): validate.DurationRules;

        /**
         * Creates a plain object from a DurationRules message. Also converts values to other types if specified.
         * @param message DurationRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.DurationRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DurationRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DurationRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TimestampRules. */
    interface ITimestampRules {

        /** TimestampRules required */
        required?: (boolean|null);

        /** TimestampRules const */
        "const"?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lt */
        lt?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lte */
        lte?: (google.protobuf.ITimestamp|null);

        /** TimestampRules gt */
        gt?: (google.protobuf.ITimestamp|null);

        /** TimestampRules gte */
        gte?: (google.protobuf.ITimestamp|null);

        /** TimestampRules ltNow */
        ltNow?: (boolean|null);

        /** TimestampRules gtNow */
        gtNow?: (boolean|null);

        /** TimestampRules within */
        within?: (google.protobuf.IDuration|null);
    }

    /** Represents a TimestampRules. */
    class TimestampRules implements ITimestampRules {

        /**
         * Constructs a new TimestampRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ITimestampRules);

        /** TimestampRules required. */
        public required: boolean;

        /** TimestampRules const. */
        public const?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lt. */
        public lt?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lte. */
        public lte?: (google.protobuf.ITimestamp|null);

        /** TimestampRules gt. */
        public gt?: (google.protobuf.ITimestamp|null);

        /** TimestampRules gte. */
        public gte?: (google.protobuf.ITimestamp|null);

        /** TimestampRules ltNow. */
        public ltNow: boolean;

        /** TimestampRules gtNow. */
        public gtNow: boolean;

        /** TimestampRules within. */
        public within?: (google.protobuf.IDuration|null);

        /**
         * Creates a new TimestampRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TimestampRules instance
         */
        public static create(properties?: validate.ITimestampRules): validate.TimestampRules;

        /**
         * Encodes the specified TimestampRules message. Does not implicitly {@link validate.TimestampRules.verify|verify} messages.
         * @param message TimestampRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ITimestampRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TimestampRules message, length delimited. Does not implicitly {@link validate.TimestampRules.verify|verify} messages.
         * @param message TimestampRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ITimestampRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TimestampRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TimestampRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.TimestampRules;

        /**
         * Decodes a TimestampRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TimestampRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.TimestampRules;

        /**
         * Verifies a TimestampRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TimestampRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TimestampRules
         */
        public static fromObject(object: { [k: string]: any }): validate.TimestampRules;

        /**
         * Creates a plain object from a TimestampRules message. Also converts values to other types if specified.
         * @param message TimestampRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.TimestampRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TimestampRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TimestampRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }
}

/** Namespace google. */
export namespace google {

    /** Namespace protobuf. */
    namespace protobuf {

        /** Properties of a FileDescriptorSet. */
        interface IFileDescriptorSet {

            /** FileDescriptorSet file */
            file?: (google.protobuf.IFileDescriptorProto[]|null);
        }

        /** Represents a FileDescriptorSet. */
        class FileDescriptorSet implements IFileDescriptorSet {

            /**
             * Constructs a new FileDescriptorSet.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFileDescriptorSet);

            /** FileDescriptorSet file. */
            public file: google.protobuf.IFileDescriptorProto[];

            /**
             * Creates a new FileDescriptorSet instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FileDescriptorSet instance
             */
            public static create(properties?: google.protobuf.IFileDescriptorSet): google.protobuf.FileDescriptorSet;

            /**
             * Encodes the specified FileDescriptorSet message. Does not implicitly {@link google.protobuf.FileDescriptorSet.verify|verify} messages.
             * @param message FileDescriptorSet message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFileDescriptorSet, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FileDescriptorSet message, length delimited. Does not implicitly {@link google.protobuf.FileDescriptorSet.verify|verify} messages.
             * @param message FileDescriptorSet message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFileDescriptorSet, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FileDescriptorSet message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FileDescriptorSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FileDescriptorSet;

            /**
             * Decodes a FileDescriptorSet message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FileDescriptorSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FileDescriptorSet;

            /**
             * Verifies a FileDescriptorSet message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FileDescriptorSet message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FileDescriptorSet
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FileDescriptorSet;

            /**
             * Creates a plain object from a FileDescriptorSet message. Also converts values to other types if specified.
             * @param message FileDescriptorSet
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FileDescriptorSet, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FileDescriptorSet to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FileDescriptorSet
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a FileDescriptorProto. */
        interface IFileDescriptorProto {

            /** FileDescriptorProto name */
            name?: (string|null);

            /** FileDescriptorProto package */
            "package"?: (string|null);

            /** FileDescriptorProto dependency */
            dependency?: (string[]|null);

            /** FileDescriptorProto publicDependency */
            publicDependency?: (number[]|null);

            /** FileDescriptorProto weakDependency */
            weakDependency?: (number[]|null);

            /** FileDescriptorProto messageType */
            messageType?: (google.protobuf.IDescriptorProto[]|null);

            /** FileDescriptorProto enumType */
            enumType?: (google.protobuf.IEnumDescriptorProto[]|null);

            /** FileDescriptorProto service */
            service?: (google.protobuf.IServiceDescriptorProto[]|null);

            /** FileDescriptorProto extension */
            extension?: (google.protobuf.IFieldDescriptorProto[]|null);

            /** FileDescriptorProto options */
            options?: (google.protobuf.IFileOptions|null);

            /** FileDescriptorProto sourceCodeInfo */
            sourceCodeInfo?: (google.protobuf.ISourceCodeInfo|null);

            /** FileDescriptorProto syntax */
            syntax?: (string|null);
        }

        /** Represents a FileDescriptorProto. */
        class FileDescriptorProto implements IFileDescriptorProto {

            /**
             * Constructs a new FileDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFileDescriptorProto);

            /** FileDescriptorProto name. */
            public name: string;

            /** FileDescriptorProto package. */
            public package: string;

            /** FileDescriptorProto dependency. */
            public dependency: string[];

            /** FileDescriptorProto publicDependency. */
            public publicDependency: number[];

            /** FileDescriptorProto weakDependency. */
            public weakDependency: number[];

            /** FileDescriptorProto messageType. */
            public messageType: google.protobuf.IDescriptorProto[];

            /** FileDescriptorProto enumType. */
            public enumType: google.protobuf.IEnumDescriptorProto[];

            /** FileDescriptorProto service. */
            public service: google.protobuf.IServiceDescriptorProto[];

            /** FileDescriptorProto extension. */
            public extension: google.protobuf.IFieldDescriptorProto[];

            /** FileDescriptorProto options. */
            public options?: (google.protobuf.IFileOptions|null);

            /** FileDescriptorProto sourceCodeInfo. */
            public sourceCodeInfo?: (google.protobuf.ISourceCodeInfo|null);

            /** FileDescriptorProto syntax. */
            public syntax: string;

            /**
             * Creates a new FileDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FileDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IFileDescriptorProto): google.protobuf.FileDescriptorProto;

            /**
             * Encodes the specified FileDescriptorProto message. Does not implicitly {@link google.protobuf.FileDescriptorProto.verify|verify} messages.
             * @param message FileDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFileDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FileDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.FileDescriptorProto.verify|verify} messages.
             * @param message FileDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFileDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FileDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FileDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FileDescriptorProto;

            /**
             * Decodes a FileDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FileDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FileDescriptorProto;

            /**
             * Verifies a FileDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FileDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FileDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FileDescriptorProto;

            /**
             * Creates a plain object from a FileDescriptorProto message. Also converts values to other types if specified.
             * @param message FileDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FileDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FileDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FileDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a DescriptorProto. */
        interface IDescriptorProto {

            /** DescriptorProto name */
            name?: (string|null);

            /** DescriptorProto field */
            field?: (google.protobuf.IFieldDescriptorProto[]|null);

            /** DescriptorProto extension */
            extension?: (google.protobuf.IFieldDescriptorProto[]|null);

            /** DescriptorProto nestedType */
            nestedType?: (google.protobuf.IDescriptorProto[]|null);

            /** DescriptorProto enumType */
            enumType?: (google.protobuf.IEnumDescriptorProto[]|null);

            /** DescriptorProto extensionRange */
            extensionRange?: (google.protobuf.DescriptorProto.IExtensionRange[]|null);

            /** DescriptorProto oneofDecl */
            oneofDecl?: (google.protobuf.IOneofDescriptorProto[]|null);

            /** DescriptorProto options */
            options?: (google.protobuf.IMessageOptions|null);

            /** DescriptorProto reservedRange */
            reservedRange?: (google.protobuf.DescriptorProto.IReservedRange[]|null);

            /** DescriptorProto reservedName */
            reservedName?: (string[]|null);
        }

        /** Represents a DescriptorProto. */
        class DescriptorProto implements IDescriptorProto {

            /**
             * Constructs a new DescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IDescriptorProto);

            /** DescriptorProto name. */
            public name: string;

            /** DescriptorProto field. */
            public field: google.protobuf.IFieldDescriptorProto[];

            /** DescriptorProto extension. */
            public extension: google.protobuf.IFieldDescriptorProto[];

            /** DescriptorProto nestedType. */
            public nestedType: google.protobuf.IDescriptorProto[];

            /** DescriptorProto enumType. */
            public enumType: google.protobuf.IEnumDescriptorProto[];

            /** DescriptorProto extensionRange. */
            public extensionRange: google.protobuf.DescriptorProto.IExtensionRange[];

            /** DescriptorProto oneofDecl. */
            public oneofDecl: google.protobuf.IOneofDescriptorProto[];

            /** DescriptorProto options. */
            public options?: (google.protobuf.IMessageOptions|null);

            /** DescriptorProto reservedRange. */
            public reservedRange: google.protobuf.DescriptorProto.IReservedRange[];

            /** DescriptorProto reservedName. */
            public reservedName: string[];

            /**
             * Creates a new DescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns DescriptorProto instance
             */
            public static create(properties?: google.protobuf.IDescriptorProto): google.protobuf.DescriptorProto;

            /**
             * Encodes the specified DescriptorProto message. Does not implicitly {@link google.protobuf.DescriptorProto.verify|verify} messages.
             * @param message DescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified DescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.DescriptorProto.verify|verify} messages.
             * @param message DescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a DescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns DescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.DescriptorProto;

            /**
             * Decodes a DescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns DescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.DescriptorProto;

            /**
             * Verifies a DescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a DescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns DescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.DescriptorProto;

            /**
             * Creates a plain object from a DescriptorProto message. Also converts values to other types if specified.
             * @param message DescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.DescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this DescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for DescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace DescriptorProto {

            /** Properties of an ExtensionRange. */
            interface IExtensionRange {

                /** ExtensionRange start */
                start?: (number|null);

                /** ExtensionRange end */
                end?: (number|null);
            }

            /** Represents an ExtensionRange. */
            class ExtensionRange implements IExtensionRange {

                /**
                 * Constructs a new ExtensionRange.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.DescriptorProto.IExtensionRange);

                /** ExtensionRange start. */
                public start: number;

                /** ExtensionRange end. */
                public end: number;

                /**
                 * Creates a new ExtensionRange instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ExtensionRange instance
                 */
                public static create(properties?: google.protobuf.DescriptorProto.IExtensionRange): google.protobuf.DescriptorProto.ExtensionRange;

                /**
                 * Encodes the specified ExtensionRange message. Does not implicitly {@link google.protobuf.DescriptorProto.ExtensionRange.verify|verify} messages.
                 * @param message ExtensionRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.DescriptorProto.IExtensionRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ExtensionRange message, length delimited. Does not implicitly {@link google.protobuf.DescriptorProto.ExtensionRange.verify|verify} messages.
                 * @param message ExtensionRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.DescriptorProto.IExtensionRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an ExtensionRange message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ExtensionRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.DescriptorProto.ExtensionRange;

                /**
                 * Decodes an ExtensionRange message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ExtensionRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.DescriptorProto.ExtensionRange;

                /**
                 * Verifies an ExtensionRange message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an ExtensionRange message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ExtensionRange
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.DescriptorProto.ExtensionRange;

                /**
                 * Creates a plain object from an ExtensionRange message. Also converts values to other types if specified.
                 * @param message ExtensionRange
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.DescriptorProto.ExtensionRange, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ExtensionRange to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ExtensionRange
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ReservedRange. */
            interface IReservedRange {

                /** ReservedRange start */
                start?: (number|null);

                /** ReservedRange end */
                end?: (number|null);
            }

            /** Represents a ReservedRange. */
            class ReservedRange implements IReservedRange {

                /**
                 * Constructs a new ReservedRange.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.DescriptorProto.IReservedRange);

                /** ReservedRange start. */
                public start: number;

                /** ReservedRange end. */
                public end: number;

                /**
                 * Creates a new ReservedRange instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ReservedRange instance
                 */
                public static create(properties?: google.protobuf.DescriptorProto.IReservedRange): google.protobuf.DescriptorProto.ReservedRange;

                /**
                 * Encodes the specified ReservedRange message. Does not implicitly {@link google.protobuf.DescriptorProto.ReservedRange.verify|verify} messages.
                 * @param message ReservedRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.DescriptorProto.IReservedRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ReservedRange message, length delimited. Does not implicitly {@link google.protobuf.DescriptorProto.ReservedRange.verify|verify} messages.
                 * @param message ReservedRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.DescriptorProto.IReservedRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ReservedRange message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ReservedRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.DescriptorProto.ReservedRange;

                /**
                 * Decodes a ReservedRange message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ReservedRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.DescriptorProto.ReservedRange;

                /**
                 * Verifies a ReservedRange message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ReservedRange message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ReservedRange
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.DescriptorProto.ReservedRange;

                /**
                 * Creates a plain object from a ReservedRange message. Also converts values to other types if specified.
                 * @param message ReservedRange
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.DescriptorProto.ReservedRange, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ReservedRange to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ReservedRange
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a FieldDescriptorProto. */
        interface IFieldDescriptorProto {

            /** FieldDescriptorProto name */
            name?: (string|null);

            /** FieldDescriptorProto number */
            number?: (number|null);

            /** FieldDescriptorProto label */
            label?: (google.protobuf.FieldDescriptorProto.Label|null);

            /** FieldDescriptorProto type */
            type?: (google.protobuf.FieldDescriptorProto.Type|null);

            /** FieldDescriptorProto typeName */
            typeName?: (string|null);

            /** FieldDescriptorProto extendee */
            extendee?: (string|null);

            /** FieldDescriptorProto defaultValue */
            defaultValue?: (string|null);

            /** FieldDescriptorProto oneofIndex */
            oneofIndex?: (number|null);

            /** FieldDescriptorProto jsonName */
            jsonName?: (string|null);

            /** FieldDescriptorProto options */
            options?: (google.protobuf.IFieldOptions|null);
        }

        /** Represents a FieldDescriptorProto. */
        class FieldDescriptorProto implements IFieldDescriptorProto {

            /**
             * Constructs a new FieldDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFieldDescriptorProto);

            /** FieldDescriptorProto name. */
            public name: string;

            /** FieldDescriptorProto number. */
            public number: number;

            /** FieldDescriptorProto label. */
            public label: google.protobuf.FieldDescriptorProto.Label;

            /** FieldDescriptorProto type. */
            public type: google.protobuf.FieldDescriptorProto.Type;

            /** FieldDescriptorProto typeName. */
            public typeName: string;

            /** FieldDescriptorProto extendee. */
            public extendee: string;

            /** FieldDescriptorProto defaultValue. */
            public defaultValue: string;

            /** FieldDescriptorProto oneofIndex. */
            public oneofIndex: number;

            /** FieldDescriptorProto jsonName. */
            public jsonName: string;

            /** FieldDescriptorProto options. */
            public options?: (google.protobuf.IFieldOptions|null);

            /**
             * Creates a new FieldDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FieldDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IFieldDescriptorProto): google.protobuf.FieldDescriptorProto;

            /**
             * Encodes the specified FieldDescriptorProto message. Does not implicitly {@link google.protobuf.FieldDescriptorProto.verify|verify} messages.
             * @param message FieldDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFieldDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FieldDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.FieldDescriptorProto.verify|verify} messages.
             * @param message FieldDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFieldDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FieldDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FieldDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FieldDescriptorProto;

            /**
             * Decodes a FieldDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FieldDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FieldDescriptorProto;

            /**
             * Verifies a FieldDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FieldDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FieldDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FieldDescriptorProto;

            /**
             * Creates a plain object from a FieldDescriptorProto message. Also converts values to other types if specified.
             * @param message FieldDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FieldDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FieldDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FieldDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace FieldDescriptorProto {

            /** Type enum. */
            enum Type {
                TYPE_DOUBLE = 1,
                TYPE_FLOAT = 2,
                TYPE_INT64 = 3,
                TYPE_UINT64 = 4,
                TYPE_INT32 = 5,
                TYPE_FIXED64 = 6,
                TYPE_FIXED32 = 7,
                TYPE_BOOL = 8,
                TYPE_STRING = 9,
                TYPE_GROUP = 10,
                TYPE_MESSAGE = 11,
                TYPE_BYTES = 12,
                TYPE_UINT32 = 13,
                TYPE_ENUM = 14,
                TYPE_SFIXED32 = 15,
                TYPE_SFIXED64 = 16,
                TYPE_SINT32 = 17,
                TYPE_SINT64 = 18
            }

            /** Label enum. */
            enum Label {
                LABEL_OPTIONAL = 1,
                LABEL_REQUIRED = 2,
                LABEL_REPEATED = 3
            }
        }

        /** Properties of an OneofDescriptorProto. */
        interface IOneofDescriptorProto {

            /** OneofDescriptorProto name */
            name?: (string|null);

            /** OneofDescriptorProto options */
            options?: (google.protobuf.IOneofOptions|null);
        }

        /** Represents an OneofDescriptorProto. */
        class OneofDescriptorProto implements IOneofDescriptorProto {

            /**
             * Constructs a new OneofDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IOneofDescriptorProto);

            /** OneofDescriptorProto name. */
            public name: string;

            /** OneofDescriptorProto options. */
            public options?: (google.protobuf.IOneofOptions|null);

            /**
             * Creates a new OneofDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns OneofDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IOneofDescriptorProto): google.protobuf.OneofDescriptorProto;

            /**
             * Encodes the specified OneofDescriptorProto message. Does not implicitly {@link google.protobuf.OneofDescriptorProto.verify|verify} messages.
             * @param message OneofDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IOneofDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified OneofDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.OneofDescriptorProto.verify|verify} messages.
             * @param message OneofDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IOneofDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an OneofDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns OneofDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.OneofDescriptorProto;

            /**
             * Decodes an OneofDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns OneofDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.OneofDescriptorProto;

            /**
             * Verifies an OneofDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an OneofDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns OneofDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.OneofDescriptorProto;

            /**
             * Creates a plain object from an OneofDescriptorProto message. Also converts values to other types if specified.
             * @param message OneofDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.OneofDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this OneofDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for OneofDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnumDescriptorProto. */
        interface IEnumDescriptorProto {

            /** EnumDescriptorProto name */
            name?: (string|null);

            /** EnumDescriptorProto value */
            value?: (google.protobuf.IEnumValueDescriptorProto[]|null);

            /** EnumDescriptorProto options */
            options?: (google.protobuf.IEnumOptions|null);
        }

        /** Represents an EnumDescriptorProto. */
        class EnumDescriptorProto implements IEnumDescriptorProto {

            /**
             * Constructs a new EnumDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IEnumDescriptorProto);

            /** EnumDescriptorProto name. */
            public name: string;

            /** EnumDescriptorProto value. */
            public value: google.protobuf.IEnumValueDescriptorProto[];

            /** EnumDescriptorProto options. */
            public options?: (google.protobuf.IEnumOptions|null);

            /**
             * Creates a new EnumDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnumDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IEnumDescriptorProto): google.protobuf.EnumDescriptorProto;

            /**
             * Encodes the specified EnumDescriptorProto message. Does not implicitly {@link google.protobuf.EnumDescriptorProto.verify|verify} messages.
             * @param message EnumDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IEnumDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnumDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.EnumDescriptorProto.verify|verify} messages.
             * @param message EnumDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IEnumDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnumDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnumDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumDescriptorProto;

            /**
             * Decodes an EnumDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnumDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumDescriptorProto;

            /**
             * Verifies an EnumDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnumDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.EnumDescriptorProto;

            /**
             * Creates a plain object from an EnumDescriptorProto message. Also converts values to other types if specified.
             * @param message EnumDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.EnumDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnumDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnumValueDescriptorProto. */
        interface IEnumValueDescriptorProto {

            /** EnumValueDescriptorProto name */
            name?: (string|null);

            /** EnumValueDescriptorProto number */
            number?: (number|null);

            /** EnumValueDescriptorProto options */
            options?: (google.protobuf.IEnumValueOptions|null);
        }

        /** Represents an EnumValueDescriptorProto. */
        class EnumValueDescriptorProto implements IEnumValueDescriptorProto {

            /**
             * Constructs a new EnumValueDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IEnumValueDescriptorProto);

            /** EnumValueDescriptorProto name. */
            public name: string;

            /** EnumValueDescriptorProto number. */
            public number: number;

            /** EnumValueDescriptorProto options. */
            public options?: (google.protobuf.IEnumValueOptions|null);

            /**
             * Creates a new EnumValueDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnumValueDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IEnumValueDescriptorProto): google.protobuf.EnumValueDescriptorProto;

            /**
             * Encodes the specified EnumValueDescriptorProto message. Does not implicitly {@link google.protobuf.EnumValueDescriptorProto.verify|verify} messages.
             * @param message EnumValueDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IEnumValueDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnumValueDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.EnumValueDescriptorProto.verify|verify} messages.
             * @param message EnumValueDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IEnumValueDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnumValueDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnumValueDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumValueDescriptorProto;

            /**
             * Decodes an EnumValueDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnumValueDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumValueDescriptorProto;

            /**
             * Verifies an EnumValueDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnumValueDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumValueDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.EnumValueDescriptorProto;

            /**
             * Creates a plain object from an EnumValueDescriptorProto message. Also converts values to other types if specified.
             * @param message EnumValueDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.EnumValueDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumValueDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnumValueDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ServiceDescriptorProto. */
        interface IServiceDescriptorProto {

            /** ServiceDescriptorProto name */
            name?: (string|null);

            /** ServiceDescriptorProto method */
            method?: (google.protobuf.IMethodDescriptorProto[]|null);

            /** ServiceDescriptorProto options */
            options?: (google.protobuf.IServiceOptions|null);
        }

        /** Represents a ServiceDescriptorProto. */
        class ServiceDescriptorProto implements IServiceDescriptorProto {

            /**
             * Constructs a new ServiceDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IServiceDescriptorProto);

            /** ServiceDescriptorProto name. */
            public name: string;

            /** ServiceDescriptorProto method. */
            public method: google.protobuf.IMethodDescriptorProto[];

            /** ServiceDescriptorProto options. */
            public options?: (google.protobuf.IServiceOptions|null);

            /**
             * Creates a new ServiceDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ServiceDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IServiceDescriptorProto): google.protobuf.ServiceDescriptorProto;

            /**
             * Encodes the specified ServiceDescriptorProto message. Does not implicitly {@link google.protobuf.ServiceDescriptorProto.verify|verify} messages.
             * @param message ServiceDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IServiceDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ServiceDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.ServiceDescriptorProto.verify|verify} messages.
             * @param message ServiceDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IServiceDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ServiceDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ServiceDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.ServiceDescriptorProto;

            /**
             * Decodes a ServiceDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ServiceDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.ServiceDescriptorProto;

            /**
             * Verifies a ServiceDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ServiceDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ServiceDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.ServiceDescriptorProto;

            /**
             * Creates a plain object from a ServiceDescriptorProto message. Also converts values to other types if specified.
             * @param message ServiceDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.ServiceDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ServiceDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ServiceDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a MethodDescriptorProto. */
        interface IMethodDescriptorProto {

            /** MethodDescriptorProto name */
            name?: (string|null);

            /** MethodDescriptorProto inputType */
            inputType?: (string|null);

            /** MethodDescriptorProto outputType */
            outputType?: (string|null);

            /** MethodDescriptorProto options */
            options?: (google.protobuf.IMethodOptions|null);

            /** MethodDescriptorProto clientStreaming */
            clientStreaming?: (boolean|null);

            /** MethodDescriptorProto serverStreaming */
            serverStreaming?: (boolean|null);
        }

        /** Represents a MethodDescriptorProto. */
        class MethodDescriptorProto implements IMethodDescriptorProto {

            /**
             * Constructs a new MethodDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IMethodDescriptorProto);

            /** MethodDescriptorProto name. */
            public name: string;

            /** MethodDescriptorProto inputType. */
            public inputType: string;

            /** MethodDescriptorProto outputType. */
            public outputType: string;

            /** MethodDescriptorProto options. */
            public options?: (google.protobuf.IMethodOptions|null);

            /** MethodDescriptorProto clientStreaming. */
            public clientStreaming: boolean;

            /** MethodDescriptorProto serverStreaming. */
            public serverStreaming: boolean;

            /**
             * Creates a new MethodDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns MethodDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IMethodDescriptorProto): google.protobuf.MethodDescriptorProto;

            /**
             * Encodes the specified MethodDescriptorProto message. Does not implicitly {@link google.protobuf.MethodDescriptorProto.verify|verify} messages.
             * @param message MethodDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IMethodDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified MethodDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.MethodDescriptorProto.verify|verify} messages.
             * @param message MethodDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IMethodDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MethodDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns MethodDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.MethodDescriptorProto;

            /**
             * Decodes a MethodDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns MethodDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.MethodDescriptorProto;

            /**
             * Verifies a MethodDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a MethodDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MethodDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.MethodDescriptorProto;

            /**
             * Creates a plain object from a MethodDescriptorProto message. Also converts values to other types if specified.
             * @param message MethodDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.MethodDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MethodDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for MethodDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a FileOptions. */
        interface IFileOptions {

            /** FileOptions javaPackage */
            javaPackage?: (string|null);

            /** FileOptions javaOuterClassname */
            javaOuterClassname?: (string|null);

            /** FileOptions javaMultipleFiles */
            javaMultipleFiles?: (boolean|null);

            /** FileOptions javaGenerateEqualsAndHash */
            javaGenerateEqualsAndHash?: (boolean|null);

            /** FileOptions javaStringCheckUtf8 */
            javaStringCheckUtf8?: (boolean|null);

            /** FileOptions optimizeFor */
            optimizeFor?: (google.protobuf.FileOptions.OptimizeMode|null);

            /** FileOptions goPackage */
            goPackage?: (string|null);

            /** FileOptions ccGenericServices */
            ccGenericServices?: (boolean|null);

            /** FileOptions javaGenericServices */
            javaGenericServices?: (boolean|null);

            /** FileOptions pyGenericServices */
            pyGenericServices?: (boolean|null);

            /** FileOptions deprecated */
            deprecated?: (boolean|null);

            /** FileOptions ccEnableArenas */
            ccEnableArenas?: (boolean|null);

            /** FileOptions objcClassPrefix */
            objcClassPrefix?: (string|null);

            /** FileOptions csharpNamespace */
            csharpNamespace?: (string|null);

            /** FileOptions uninterpretedOption */
            uninterpretedOption?: (google.protobuf.IUninterpretedOption[]|null);
        }

        /** Represents a FileOptions. */
        class FileOptions implements IFileOptions {

            /**
             * Constructs a new FileOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFileOptions);

            /** FileOptions javaPackage. */
            public javaPackage: string;

            /** FileOptions javaOuterClassname. */
            public javaOuterClassname: string;

            /** FileOptions javaMultipleFiles. */
            public javaMultipleFiles: boolean;

            /** FileOptions javaGenerateEqualsAndHash. */
            public javaGenerateEqualsAndHash: boolean;

            /** FileOptions javaStringCheckUtf8. */
            public javaStringCheckUtf8: boolean;

            /** FileOptions optimizeFor. */
            public optimizeFor: google.protobuf.FileOptions.OptimizeMode;

            /** FileOptions goPackage. */
            public goPackage: string;

            /** FileOptions ccGenericServices. */
            public ccGenericServices: boolean;

            /** FileOptions javaGenericServices. */
            public javaGenericServices: boolean;

            /** FileOptions pyGenericServices. */
            public pyGenericServices: boolean;

            /** FileOptions deprecated. */
            public deprecated: boolean;

            /** FileOptions ccEnableArenas. */
            public ccEnableArenas: boolean;

            /** FileOptions objcClassPrefix. */
            public objcClassPrefix: string;

            /** FileOptions csharpNamespace. */
            public csharpNamespace: string;

            /** FileOptions uninterpretedOption. */
            public uninterpretedOption: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new FileOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FileOptions instance
             */
            public static create(properties?: google.protobuf.IFileOptions): google.protobuf.FileOptions;

            /**
             * Encodes the specified FileOptions message. Does not implicitly {@link google.protobuf.FileOptions.verify|verify} messages.
             * @param message FileOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFileOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FileOptions message, length delimited. Does not implicitly {@link google.protobuf.FileOptions.verify|verify} messages.
             * @param message FileOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFileOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FileOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FileOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FileOptions;

            /**
             * Decodes a FileOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FileOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FileOptions;

            /**
             * Verifies a FileOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FileOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FileOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FileOptions;

            /**
             * Creates a plain object from a FileOptions message. Also converts values to other types if specified.
             * @param message FileOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FileOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FileOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FileOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace FileOptions {

            /** OptimizeMode enum. */
            enum OptimizeMode {
                SPEED = 1,
                CODE_SIZE = 2,
                LITE_RUNTIME = 3
            }
        }

        /** Properties of a MessageOptions. */
        interface IMessageOptions {

            /** MessageOptions messageSetWireFormat */
            messageSetWireFormat?: (boolean|null);

            /** MessageOptions noStandardDescriptorAccessor */
            noStandardDescriptorAccessor?: (boolean|null);

            /** MessageOptions deprecated */
            deprecated?: (boolean|null);

            /** MessageOptions mapEntry */
            mapEntry?: (boolean|null);

            /** MessageOptions uninterpretedOption */
            uninterpretedOption?: (google.protobuf.IUninterpretedOption[]|null);

            /** MessageOptions .validate.disabled */
            ".validate.disabled"?: (boolean|null);

            /** MessageOptions .validate.ignored */
            ".validate.ignored"?: (boolean|null);
        }

        /** Represents a MessageOptions. */
        class MessageOptions implements IMessageOptions {

            /**
             * Constructs a new MessageOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IMessageOptions);

            /** MessageOptions messageSetWireFormat. */
            public messageSetWireFormat: boolean;

            /** MessageOptions noStandardDescriptorAccessor. */
            public noStandardDescriptorAccessor: boolean;

            /** MessageOptions deprecated. */
            public deprecated: boolean;

            /** MessageOptions mapEntry. */
            public mapEntry: boolean;

            /** MessageOptions uninterpretedOption. */
            public uninterpretedOption: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new MessageOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns MessageOptions instance
             */
            public static create(properties?: google.protobuf.IMessageOptions): google.protobuf.MessageOptions;

            /**
             * Encodes the specified MessageOptions message. Does not implicitly {@link google.protobuf.MessageOptions.verify|verify} messages.
             * @param message MessageOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IMessageOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified MessageOptions message, length delimited. Does not implicitly {@link google.protobuf.MessageOptions.verify|verify} messages.
             * @param message MessageOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IMessageOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MessageOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns MessageOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.MessageOptions;

            /**
             * Decodes a MessageOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns MessageOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.MessageOptions;

            /**
             * Verifies a MessageOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a MessageOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MessageOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.MessageOptions;

            /**
             * Creates a plain object from a MessageOptions message. Also converts values to other types if specified.
             * @param message MessageOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.MessageOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MessageOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for MessageOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a FieldOptions. */
        interface IFieldOptions {

            /** FieldOptions ctype */
            ctype?: (google.protobuf.FieldOptions.CType|null);

            /** FieldOptions packed */
            packed?: (boolean|null);

            /** FieldOptions jstype */
            jstype?: (google.protobuf.FieldOptions.JSType|null);

            /** FieldOptions lazy */
            lazy?: (boolean|null);

            /** FieldOptions deprecated */
            deprecated?: (boolean|null);

            /** FieldOptions weak */
            weak?: (boolean|null);

            /** FieldOptions uninterpretedOption */
            uninterpretedOption?: (google.protobuf.IUninterpretedOption[]|null);

            /** FieldOptions .validate.rules */
            ".validate.rules"?: (validate.IFieldRules|null);
        }

        /** Represents a FieldOptions. */
        class FieldOptions implements IFieldOptions {

            /**
             * Constructs a new FieldOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFieldOptions);

            /** FieldOptions ctype. */
            public ctype: google.protobuf.FieldOptions.CType;

            /** FieldOptions packed. */
            public packed: boolean;

            /** FieldOptions jstype. */
            public jstype: google.protobuf.FieldOptions.JSType;

            /** FieldOptions lazy. */
            public lazy: boolean;

            /** FieldOptions deprecated. */
            public deprecated: boolean;

            /** FieldOptions weak. */
            public weak: boolean;

            /** FieldOptions uninterpretedOption. */
            public uninterpretedOption: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new FieldOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FieldOptions instance
             */
            public static create(properties?: google.protobuf.IFieldOptions): google.protobuf.FieldOptions;

            /**
             * Encodes the specified FieldOptions message. Does not implicitly {@link google.protobuf.FieldOptions.verify|verify} messages.
             * @param message FieldOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFieldOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FieldOptions message, length delimited. Does not implicitly {@link google.protobuf.FieldOptions.verify|verify} messages.
             * @param message FieldOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFieldOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FieldOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FieldOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FieldOptions;

            /**
             * Decodes a FieldOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FieldOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FieldOptions;

            /**
             * Verifies a FieldOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FieldOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FieldOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FieldOptions;

            /**
             * Creates a plain object from a FieldOptions message. Also converts values to other types if specified.
             * @param message FieldOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FieldOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FieldOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FieldOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace FieldOptions {

            /** CType enum. */
            enum CType {
                STRING = 0,
                CORD = 1,
                STRING_PIECE = 2
            }

            /** JSType enum. */
            enum JSType {
                JS_NORMAL = 0,
                JS_STRING = 1,
                JS_NUMBER = 2
            }
        }

        /** Properties of an OneofOptions. */
        interface IOneofOptions {

            /** OneofOptions uninterpretedOption */
            uninterpretedOption?: (google.protobuf.IUninterpretedOption[]|null);

            /** OneofOptions .validate.required */
            ".validate.required"?: (boolean|null);
        }

        /** Represents an OneofOptions. */
        class OneofOptions implements IOneofOptions {

            /**
             * Constructs a new OneofOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IOneofOptions);

            /** OneofOptions uninterpretedOption. */
            public uninterpretedOption: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new OneofOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns OneofOptions instance
             */
            public static create(properties?: google.protobuf.IOneofOptions): google.protobuf.OneofOptions;

            /**
             * Encodes the specified OneofOptions message. Does not implicitly {@link google.protobuf.OneofOptions.verify|verify} messages.
             * @param message OneofOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IOneofOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified OneofOptions message, length delimited. Does not implicitly {@link google.protobuf.OneofOptions.verify|verify} messages.
             * @param message OneofOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IOneofOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an OneofOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns OneofOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.OneofOptions;

            /**
             * Decodes an OneofOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns OneofOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.OneofOptions;

            /**
             * Verifies an OneofOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an OneofOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns OneofOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.OneofOptions;

            /**
             * Creates a plain object from an OneofOptions message. Also converts values to other types if specified.
             * @param message OneofOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.OneofOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this OneofOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for OneofOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnumOptions. */
        interface IEnumOptions {

            /** EnumOptions allowAlias */
            allowAlias?: (boolean|null);

            /** EnumOptions deprecated */
            deprecated?: (boolean|null);

            /** EnumOptions uninterpretedOption */
            uninterpretedOption?: (google.protobuf.IUninterpretedOption[]|null);
        }

        /** Represents an EnumOptions. */
        class EnumOptions implements IEnumOptions {

            /**
             * Constructs a new EnumOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IEnumOptions);

            /** EnumOptions allowAlias. */
            public allowAlias: boolean;

            /** EnumOptions deprecated. */
            public deprecated: boolean;

            /** EnumOptions uninterpretedOption. */
            public uninterpretedOption: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new EnumOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnumOptions instance
             */
            public static create(properties?: google.protobuf.IEnumOptions): google.protobuf.EnumOptions;

            /**
             * Encodes the specified EnumOptions message. Does not implicitly {@link google.protobuf.EnumOptions.verify|verify} messages.
             * @param message EnumOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IEnumOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnumOptions message, length delimited. Does not implicitly {@link google.protobuf.EnumOptions.verify|verify} messages.
             * @param message EnumOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IEnumOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnumOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnumOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumOptions;

            /**
             * Decodes an EnumOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnumOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumOptions;

            /**
             * Verifies an EnumOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnumOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.EnumOptions;

            /**
             * Creates a plain object from an EnumOptions message. Also converts values to other types if specified.
             * @param message EnumOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.EnumOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnumOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnumValueOptions. */
        interface IEnumValueOptions {

            /** EnumValueOptions deprecated */
            deprecated?: (boolean|null);

            /** EnumValueOptions uninterpretedOption */
            uninterpretedOption?: (google.protobuf.IUninterpretedOption[]|null);
        }

        /** Represents an EnumValueOptions. */
        class EnumValueOptions implements IEnumValueOptions {

            /**
             * Constructs a new EnumValueOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IEnumValueOptions);

            /** EnumValueOptions deprecated. */
            public deprecated: boolean;

            /** EnumValueOptions uninterpretedOption. */
            public uninterpretedOption: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new EnumValueOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnumValueOptions instance
             */
            public static create(properties?: google.protobuf.IEnumValueOptions): google.protobuf.EnumValueOptions;

            /**
             * Encodes the specified EnumValueOptions message. Does not implicitly {@link google.protobuf.EnumValueOptions.verify|verify} messages.
             * @param message EnumValueOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IEnumValueOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnumValueOptions message, length delimited. Does not implicitly {@link google.protobuf.EnumValueOptions.verify|verify} messages.
             * @param message EnumValueOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IEnumValueOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnumValueOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnumValueOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumValueOptions;

            /**
             * Decodes an EnumValueOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnumValueOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumValueOptions;

            /**
             * Verifies an EnumValueOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnumValueOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumValueOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.EnumValueOptions;

            /**
             * Creates a plain object from an EnumValueOptions message. Also converts values to other types if specified.
             * @param message EnumValueOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.EnumValueOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumValueOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnumValueOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ServiceOptions. */
        interface IServiceOptions {

            /** ServiceOptions deprecated */
            deprecated?: (boolean|null);

            /** ServiceOptions uninterpretedOption */
            uninterpretedOption?: (google.protobuf.IUninterpretedOption[]|null);
        }

        /** Represents a ServiceOptions. */
        class ServiceOptions implements IServiceOptions {

            /**
             * Constructs a new ServiceOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IServiceOptions);

            /** ServiceOptions deprecated. */
            public deprecated: boolean;

            /** ServiceOptions uninterpretedOption. */
            public uninterpretedOption: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new ServiceOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ServiceOptions instance
             */
            public static create(properties?: google.protobuf.IServiceOptions): google.protobuf.ServiceOptions;

            /**
             * Encodes the specified ServiceOptions message. Does not implicitly {@link google.protobuf.ServiceOptions.verify|verify} messages.
             * @param message ServiceOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IServiceOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ServiceOptions message, length delimited. Does not implicitly {@link google.protobuf.ServiceOptions.verify|verify} messages.
             * @param message ServiceOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IServiceOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ServiceOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ServiceOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.ServiceOptions;

            /**
             * Decodes a ServiceOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ServiceOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.ServiceOptions;

            /**
             * Verifies a ServiceOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ServiceOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ServiceOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.ServiceOptions;

            /**
             * Creates a plain object from a ServiceOptions message. Also converts values to other types if specified.
             * @param message ServiceOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.ServiceOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ServiceOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ServiceOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a MethodOptions. */
        interface IMethodOptions {

            /** MethodOptions deprecated */
            deprecated?: (boolean|null);

            /** MethodOptions uninterpretedOption */
            uninterpretedOption?: (google.protobuf.IUninterpretedOption[]|null);
        }

        /** Represents a MethodOptions. */
        class MethodOptions implements IMethodOptions {

            /**
             * Constructs a new MethodOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IMethodOptions);

            /** MethodOptions deprecated. */
            public deprecated: boolean;

            /** MethodOptions uninterpretedOption. */
            public uninterpretedOption: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new MethodOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns MethodOptions instance
             */
            public static create(properties?: google.protobuf.IMethodOptions): google.protobuf.MethodOptions;

            /**
             * Encodes the specified MethodOptions message. Does not implicitly {@link google.protobuf.MethodOptions.verify|verify} messages.
             * @param message MethodOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IMethodOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified MethodOptions message, length delimited. Does not implicitly {@link google.protobuf.MethodOptions.verify|verify} messages.
             * @param message MethodOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IMethodOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MethodOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns MethodOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.MethodOptions;

            /**
             * Decodes a MethodOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns MethodOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.MethodOptions;

            /**
             * Verifies a MethodOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a MethodOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MethodOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.MethodOptions;

            /**
             * Creates a plain object from a MethodOptions message. Also converts values to other types if specified.
             * @param message MethodOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.MethodOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MethodOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for MethodOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an UninterpretedOption. */
        interface IUninterpretedOption {

            /** UninterpretedOption name */
            name?: (google.protobuf.UninterpretedOption.INamePart[]|null);

            /** UninterpretedOption identifierValue */
            identifierValue?: (string|null);

            /** UninterpretedOption positiveIntValue */
            positiveIntValue?: (number|Long|null);

            /** UninterpretedOption negativeIntValue */
            negativeIntValue?: (number|Long|null);

            /** UninterpretedOption doubleValue */
            doubleValue?: (number|null);

            /** UninterpretedOption stringValue */
            stringValue?: (Uint8Array|null);

            /** UninterpretedOption aggregateValue */
            aggregateValue?: (string|null);
        }

        /** Represents an UninterpretedOption. */
        class UninterpretedOption implements IUninterpretedOption {

            /**
             * Constructs a new UninterpretedOption.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IUninterpretedOption);

            /** UninterpretedOption name. */
            public name: google.protobuf.UninterpretedOption.INamePart[];

            /** UninterpretedOption identifierValue. */
            public identifierValue: string;

            /** UninterpretedOption positiveIntValue. */
            public positiveIntValue: (number|Long);

            /** UninterpretedOption negativeIntValue. */
            public negativeIntValue: (number|Long);

            /** UninterpretedOption doubleValue. */
            public doubleValue: number;

            /** UninterpretedOption stringValue. */
            public stringValue: Uint8Array;

            /** UninterpretedOption aggregateValue. */
            public aggregateValue: string;

            /**
             * Creates a new UninterpretedOption instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UninterpretedOption instance
             */
            public static create(properties?: google.protobuf.IUninterpretedOption): google.protobuf.UninterpretedOption;

            /**
             * Encodes the specified UninterpretedOption message. Does not implicitly {@link google.protobuf.UninterpretedOption.verify|verify} messages.
             * @param message UninterpretedOption message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IUninterpretedOption, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UninterpretedOption message, length delimited. Does not implicitly {@link google.protobuf.UninterpretedOption.verify|verify} messages.
             * @param message UninterpretedOption message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IUninterpretedOption, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an UninterpretedOption message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UninterpretedOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.UninterpretedOption;

            /**
             * Decodes an UninterpretedOption message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UninterpretedOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.UninterpretedOption;

            /**
             * Verifies an UninterpretedOption message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an UninterpretedOption message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UninterpretedOption
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.UninterpretedOption;

            /**
             * Creates a plain object from an UninterpretedOption message. Also converts values to other types if specified.
             * @param message UninterpretedOption
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.UninterpretedOption, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UninterpretedOption to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UninterpretedOption
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace UninterpretedOption {

            /** Properties of a NamePart. */
            interface INamePart {

                /** NamePart namePart */
                namePart: string;

                /** NamePart isExtension */
                isExtension: boolean;
            }

            /** Represents a NamePart. */
            class NamePart implements INamePart {

                /**
                 * Constructs a new NamePart.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.UninterpretedOption.INamePart);

                /** NamePart namePart. */
                public namePart: string;

                /** NamePart isExtension. */
                public isExtension: boolean;

                /**
                 * Creates a new NamePart instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns NamePart instance
                 */
                public static create(properties?: google.protobuf.UninterpretedOption.INamePart): google.protobuf.UninterpretedOption.NamePart;

                /**
                 * Encodes the specified NamePart message. Does not implicitly {@link google.protobuf.UninterpretedOption.NamePart.verify|verify} messages.
                 * @param message NamePart message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.UninterpretedOption.INamePart, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified NamePart message, length delimited. Does not implicitly {@link google.protobuf.UninterpretedOption.NamePart.verify|verify} messages.
                 * @param message NamePart message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.UninterpretedOption.INamePart, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a NamePart message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns NamePart
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.UninterpretedOption.NamePart;

                /**
                 * Decodes a NamePart message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns NamePart
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.UninterpretedOption.NamePart;

                /**
                 * Verifies a NamePart message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a NamePart message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns NamePart
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.UninterpretedOption.NamePart;

                /**
                 * Creates a plain object from a NamePart message. Also converts values to other types if specified.
                 * @param message NamePart
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.UninterpretedOption.NamePart, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this NamePart to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for NamePart
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a SourceCodeInfo. */
        interface ISourceCodeInfo {

            /** SourceCodeInfo location */
            location?: (google.protobuf.SourceCodeInfo.ILocation[]|null);
        }

        /** Represents a SourceCodeInfo. */
        class SourceCodeInfo implements ISourceCodeInfo {

            /**
             * Constructs a new SourceCodeInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.ISourceCodeInfo);

            /** SourceCodeInfo location. */
            public location: google.protobuf.SourceCodeInfo.ILocation[];

            /**
             * Creates a new SourceCodeInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SourceCodeInfo instance
             */
            public static create(properties?: google.protobuf.ISourceCodeInfo): google.protobuf.SourceCodeInfo;

            /**
             * Encodes the specified SourceCodeInfo message. Does not implicitly {@link google.protobuf.SourceCodeInfo.verify|verify} messages.
             * @param message SourceCodeInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.ISourceCodeInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SourceCodeInfo message, length delimited. Does not implicitly {@link google.protobuf.SourceCodeInfo.verify|verify} messages.
             * @param message SourceCodeInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.ISourceCodeInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SourceCodeInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SourceCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.SourceCodeInfo;

            /**
             * Decodes a SourceCodeInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SourceCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.SourceCodeInfo;

            /**
             * Verifies a SourceCodeInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SourceCodeInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SourceCodeInfo
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.SourceCodeInfo;

            /**
             * Creates a plain object from a SourceCodeInfo message. Also converts values to other types if specified.
             * @param message SourceCodeInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.SourceCodeInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SourceCodeInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SourceCodeInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace SourceCodeInfo {

            /** Properties of a Location. */
            interface ILocation {

                /** Location path */
                path?: (number[]|null);

                /** Location span */
                span?: (number[]|null);

                /** Location leadingComments */
                leadingComments?: (string|null);

                /** Location trailingComments */
                trailingComments?: (string|null);

                /** Location leadingDetachedComments */
                leadingDetachedComments?: (string[]|null);
            }

            /** Represents a Location. */
            class Location implements ILocation {

                /**
                 * Constructs a new Location.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.SourceCodeInfo.ILocation);

                /** Location path. */
                public path: number[];

                /** Location span. */
                public span: number[];

                /** Location leadingComments. */
                public leadingComments: string;

                /** Location trailingComments. */
                public trailingComments: string;

                /** Location leadingDetachedComments. */
                public leadingDetachedComments: string[];

                /**
                 * Creates a new Location instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Location instance
                 */
                public static create(properties?: google.protobuf.SourceCodeInfo.ILocation): google.protobuf.SourceCodeInfo.Location;

                /**
                 * Encodes the specified Location message. Does not implicitly {@link google.protobuf.SourceCodeInfo.Location.verify|verify} messages.
                 * @param message Location message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.SourceCodeInfo.ILocation, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Location message, length delimited. Does not implicitly {@link google.protobuf.SourceCodeInfo.Location.verify|verify} messages.
                 * @param message Location message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.SourceCodeInfo.ILocation, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Location message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Location
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.SourceCodeInfo.Location;

                /**
                 * Decodes a Location message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Location
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.SourceCodeInfo.Location;

                /**
                 * Verifies a Location message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Location message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Location
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.SourceCodeInfo.Location;

                /**
                 * Creates a plain object from a Location message. Also converts values to other types if specified.
                 * @param message Location
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.SourceCodeInfo.Location, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Location to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Location
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a GeneratedCodeInfo. */
        interface IGeneratedCodeInfo {

            /** GeneratedCodeInfo annotation */
            annotation?: (google.protobuf.GeneratedCodeInfo.IAnnotation[]|null);
        }

        /** Represents a GeneratedCodeInfo. */
        class GeneratedCodeInfo implements IGeneratedCodeInfo {

            /**
             * Constructs a new GeneratedCodeInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IGeneratedCodeInfo);

            /** GeneratedCodeInfo annotation. */
            public annotation: google.protobuf.GeneratedCodeInfo.IAnnotation[];

            /**
             * Creates a new GeneratedCodeInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GeneratedCodeInfo instance
             */
            public static create(properties?: google.protobuf.IGeneratedCodeInfo): google.protobuf.GeneratedCodeInfo;

            /**
             * Encodes the specified GeneratedCodeInfo message. Does not implicitly {@link google.protobuf.GeneratedCodeInfo.verify|verify} messages.
             * @param message GeneratedCodeInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IGeneratedCodeInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GeneratedCodeInfo message, length delimited. Does not implicitly {@link google.protobuf.GeneratedCodeInfo.verify|verify} messages.
             * @param message GeneratedCodeInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IGeneratedCodeInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GeneratedCodeInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GeneratedCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.GeneratedCodeInfo;

            /**
             * Decodes a GeneratedCodeInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GeneratedCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.GeneratedCodeInfo;

            /**
             * Verifies a GeneratedCodeInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GeneratedCodeInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GeneratedCodeInfo
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.GeneratedCodeInfo;

            /**
             * Creates a plain object from a GeneratedCodeInfo message. Also converts values to other types if specified.
             * @param message GeneratedCodeInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.GeneratedCodeInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GeneratedCodeInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GeneratedCodeInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace GeneratedCodeInfo {

            /** Properties of an Annotation. */
            interface IAnnotation {

                /** Annotation path */
                path?: (number[]|null);

                /** Annotation sourceFile */
                sourceFile?: (string|null);

                /** Annotation begin */
                begin?: (number|null);

                /** Annotation end */
                end?: (number|null);
            }

            /** Represents an Annotation. */
            class Annotation implements IAnnotation {

                /**
                 * Constructs a new Annotation.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.GeneratedCodeInfo.IAnnotation);

                /** Annotation path. */
                public path: number[];

                /** Annotation sourceFile. */
                public sourceFile: string;

                /** Annotation begin. */
                public begin: number;

                /** Annotation end. */
                public end: number;

                /**
                 * Creates a new Annotation instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Annotation instance
                 */
                public static create(properties?: google.protobuf.GeneratedCodeInfo.IAnnotation): google.protobuf.GeneratedCodeInfo.Annotation;

                /**
                 * Encodes the specified Annotation message. Does not implicitly {@link google.protobuf.GeneratedCodeInfo.Annotation.verify|verify} messages.
                 * @param message Annotation message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.GeneratedCodeInfo.IAnnotation, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Annotation message, length delimited. Does not implicitly {@link google.protobuf.GeneratedCodeInfo.Annotation.verify|verify} messages.
                 * @param message Annotation message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.GeneratedCodeInfo.IAnnotation, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an Annotation message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Annotation
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.GeneratedCodeInfo.Annotation;

                /**
                 * Decodes an Annotation message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Annotation
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.GeneratedCodeInfo.Annotation;

                /**
                 * Verifies an Annotation message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an Annotation message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Annotation
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.GeneratedCodeInfo.Annotation;

                /**
                 * Creates a plain object from an Annotation message. Also converts values to other types if specified.
                 * @param message Annotation
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.GeneratedCodeInfo.Annotation, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Annotation to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Annotation
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a Duration. */
        interface IDuration {

            /** Duration seconds */
            seconds?: (number|Long|null);

            /** Duration nanos */
            nanos?: (number|null);
        }

        /** Represents a Duration. */
        class Duration implements IDuration {

            /**
             * Constructs a new Duration.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IDuration);

            /** Duration seconds. */
            public seconds: (number|Long);

            /** Duration nanos. */
            public nanos: number;

            /**
             * Creates a new Duration instance using the specified properties.
             * @param [properties] Properties to set
             * @returns Duration instance
             */
            public static create(properties?: google.protobuf.IDuration): google.protobuf.Duration;

            /**
             * Encodes the specified Duration message. Does not implicitly {@link google.protobuf.Duration.verify|verify} messages.
             * @param message Duration message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IDuration, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified Duration message, length delimited. Does not implicitly {@link google.protobuf.Duration.verify|verify} messages.
             * @param message Duration message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IDuration, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a Duration message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns Duration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.Duration;

            /**
             * Decodes a Duration message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns Duration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.Duration;

            /**
             * Verifies a Duration message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a Duration message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns Duration
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.Duration;

            /**
             * Creates a plain object from a Duration message. Also converts values to other types if specified.
             * @param message Duration
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.Duration, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this Duration to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for Duration
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a Timestamp. */
        interface ITimestamp {

            /** Timestamp seconds */
            seconds?: (number|Long|null);

            /** Timestamp nanos */
            nanos?: (number|null);
        }

        /** Represents a Timestamp. */
        class Timestamp implements ITimestamp {

            /**
             * Constructs a new Timestamp.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.ITimestamp);

            /** Timestamp seconds. */
            public seconds: (number|Long);

            /** Timestamp nanos. */
            public nanos: number;

            /**
             * Creates a new Timestamp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns Timestamp instance
             */
            public static create(properties?: google.protobuf.ITimestamp): google.protobuf.Timestamp;

            /**
             * Encodes the specified Timestamp message. Does not implicitly {@link google.protobuf.Timestamp.verify|verify} messages.
             * @param message Timestamp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.ITimestamp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified Timestamp message, length delimited. Does not implicitly {@link google.protobuf.Timestamp.verify|verify} messages.
             * @param message Timestamp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.ITimestamp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a Timestamp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns Timestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.Timestamp;

            /**
             * Decodes a Timestamp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns Timestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.Timestamp;

            /**
             * Verifies a Timestamp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a Timestamp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns Timestamp
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.Timestamp;

            /**
             * Creates a plain object from a Timestamp message. Also converts values to other types if specified.
             * @param message Timestamp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.Timestamp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this Timestamp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for Timestamp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }
}
