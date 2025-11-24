import * as $protobuf from "@ohos/protobufjs";
import Long = require("long");
/** Namespace trpc. */
export namespace trpc {

    /** Namespace qwallet. */
    namespace qwallet {

        /** Namespace homepage. */
        namespace homepage {

            /** Represents a Mqq */
            class Mqq extends $protobuf.rpc.Service {

                /**
                 * Constructs a new Mqq service.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 */
                constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

                /**
                 * Creates new Mqq service using the specified rpc implementation.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 * @returns RPC service. Useful where requests and/or responses are streamed.
                 */
                public static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): Mqq;

                /**
                 * Calls Account.
                 * @param request AccountReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and AccountRsp
                 */
                public account(request: trpc.qwallet.homepage.IAccountReq, callback: trpc.qwallet.homepage.Mqq.AccountCallback): void;

                /**
                 * Calls Account.
                 * @param request AccountReq message or plain object
                 * @returns Promise
                 */
                public account(request: trpc.qwallet.homepage.IAccountReq): Promise<trpc.qwallet.homepage.AccountRsp>;
            }

            namespace Mqq {

                /**
                 * Callback as used by {@link trpc.qwallet.homepage.Mqq#account}.
                 * @param error Error, if any
                 * @param [response] AccountRsp
                 */
                type AccountCallback = (error: (Error|null), response?: trpc.qwallet.homepage.AccountRsp) => void;
            }

            /** Properties of a CftAccount. */
            interface ICftAccount {

                /** CftAccount authenAccountType */
                authenAccountType?: (trpc.qwallet.homepage.AuthenAccountType|null);

                /** CftAccount goRealname */
                goRealname?: (trpc.qwallet.homepage.IHref|null);

                /** CftAccount balance */
                balance?: (number|Long|null);
            }

            /** Represents a CftAccount. */
            class CftAccount implements ICftAccount {

                /**
                 * Constructs a new CftAccount.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qwallet.homepage.ICftAccount);

                /** CftAccount authenAccountType. */
                public authenAccountType: trpc.qwallet.homepage.AuthenAccountType;

                /** CftAccount goRealname. */
                public goRealname?: (trpc.qwallet.homepage.IHref|null);

                /** CftAccount balance. */
                public balance: (number|Long);

                /**
                 * Creates a new CftAccount instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CftAccount instance
                 */
                public static create(properties?: trpc.qwallet.homepage.ICftAccount): trpc.qwallet.homepage.CftAccount;

                /**
                 * Encodes the specified CftAccount message. Does not implicitly {@link trpc.qwallet.homepage.CftAccount.verify|verify} messages.
                 * @param message CftAccount message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qwallet.homepage.ICftAccount, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CftAccount message, length delimited. Does not implicitly {@link trpc.qwallet.homepage.CftAccount.verify|verify} messages.
                 * @param message CftAccount message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qwallet.homepage.ICftAccount, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CftAccount message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CftAccount
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qwallet.homepage.CftAccount;

                /**
                 * Decodes a CftAccount message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CftAccount
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qwallet.homepage.CftAccount;

                /**
                 * Verifies a CftAccount message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CftAccount message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CftAccount
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qwallet.homepage.CftAccount;

                /**
                 * Creates a plain object from a CftAccount message. Also converts values to other types if specified.
                 * @param message CftAccount
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qwallet.homepage.CftAccount, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CftAccount to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CftAccount
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** AuthenAccountType enum. */
            enum AuthenAccountType {
                TYPE0 = 0,
                TYPE1 = 1,
                TYPE2 = 2,
                TYPE3 = 3
            }

            /** Properties of a Href. */
            interface IHref {

                /** Href url */
                url?: (string|null);

                /** Href hType */
                hType?: (trpc.qwallet.homepage.HrefType|null);

                /** Href text */
                text?: (string|null);
            }

            /** Represents a Href. */
            class Href implements IHref {

                /**
                 * Constructs a new Href.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qwallet.homepage.IHref);

                /** Href url. */
                public url: string;

                /** Href hType. */
                public hType: trpc.qwallet.homepage.HrefType;

                /** Href text. */
                public text: string;

                /**
                 * Creates a new Href instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Href instance
                 */
                public static create(properties?: trpc.qwallet.homepage.IHref): trpc.qwallet.homepage.Href;

                /**
                 * Encodes the specified Href message. Does not implicitly {@link trpc.qwallet.homepage.Href.verify|verify} messages.
                 * @param message Href message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qwallet.homepage.IHref, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Href message, length delimited. Does not implicitly {@link trpc.qwallet.homepage.Href.verify|verify} messages.
                 * @param message Href message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qwallet.homepage.IHref, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Href message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Href
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qwallet.homepage.Href;

                /**
                 * Decodes a Href message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Href
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qwallet.homepage.Href;

                /**
                 * Verifies a Href message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Href message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Href
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qwallet.homepage.Href;

                /**
                 * Creates a plain object from a Href message. Also converts values to other types if specified.
                 * @param message Href
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qwallet.homepage.Href, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Href to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Href
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** HrefType enum. */
            enum HrefType {
                DIRECT = 0,
                QRCODE = 1
            }

            /** Properties of an AccountReq. */
            interface IAccountReq {

                /** AccountReq sourceId */
                sourceId?: (string|null);
            }

            /** Represents an AccountReq. */
            class AccountReq implements IAccountReq {

                /**
                 * Constructs a new AccountReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qwallet.homepage.IAccountReq);

                /** AccountReq sourceId. */
                public sourceId: string;

                /**
                 * Creates a new AccountReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns AccountReq instance
                 */
                public static create(properties?: trpc.qwallet.homepage.IAccountReq): trpc.qwallet.homepage.AccountReq;

                /**
                 * Encodes the specified AccountReq message. Does not implicitly {@link trpc.qwallet.homepage.AccountReq.verify|verify} messages.
                 * @param message AccountReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qwallet.homepage.IAccountReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified AccountReq message, length delimited. Does not implicitly {@link trpc.qwallet.homepage.AccountReq.verify|verify} messages.
                 * @param message AccountReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qwallet.homepage.IAccountReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an AccountReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns AccountReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qwallet.homepage.AccountReq;

                /**
                 * Decodes an AccountReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns AccountReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qwallet.homepage.AccountReq;

                /**
                 * Verifies an AccountReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an AccountReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns AccountReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qwallet.homepage.AccountReq;

                /**
                 * Creates a plain object from an AccountReq message. Also converts values to other types if specified.
                 * @param message AccountReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qwallet.homepage.AccountReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this AccountReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for AccountReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an AccountRsp. */
            interface IAccountRsp {

                /** AccountRsp cftAccount */
                cftAccount?: (trpc.qwallet.homepage.ICftAccount|null);
            }

            /** Represents an AccountRsp. */
            class AccountRsp implements IAccountRsp {

                /**
                 * Constructs a new AccountRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qwallet.homepage.IAccountRsp);

                /** AccountRsp cftAccount. */
                public cftAccount?: (trpc.qwallet.homepage.ICftAccount|null);

                /**
                 * Creates a new AccountRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns AccountRsp instance
                 */
                public static create(properties?: trpc.qwallet.homepage.IAccountRsp): trpc.qwallet.homepage.AccountRsp;

                /**
                 * Encodes the specified AccountRsp message. Does not implicitly {@link trpc.qwallet.homepage.AccountRsp.verify|verify} messages.
                 * @param message AccountRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qwallet.homepage.IAccountRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified AccountRsp message, length delimited. Does not implicitly {@link trpc.qwallet.homepage.AccountRsp.verify|verify} messages.
                 * @param message AccountRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qwallet.homepage.IAccountRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an AccountRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns AccountRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qwallet.homepage.AccountRsp;

                /**
                 * Decodes an AccountRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns AccountRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qwallet.homepage.AccountRsp;

                /**
                 * Verifies an AccountRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an AccountRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns AccountRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qwallet.homepage.AccountRsp;

                /**
                 * Creates a plain object from an AccountRsp message. Also converts values to other types if specified.
                 * @param message AccountRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qwallet.homepage.AccountRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this AccountRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for AccountRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Namespace regbind. */
        namespace regbind {

            /** Properties of a GetFaceTokenReq. */
            interface IGetFaceTokenReq {

                /** GetFaceTokenReq reserved */
                reserved?: (string|null);
            }

            /** Represents a GetFaceTokenReq. */
            class GetFaceTokenReq implements IGetFaceTokenReq {

                /**
                 * Constructs a new GetFaceTokenReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qwallet.regbind.IGetFaceTokenReq);

                /** GetFaceTokenReq reserved. */
                public reserved: string;

                /**
                 * Creates a new GetFaceTokenReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetFaceTokenReq instance
                 */
                public static create(properties?: trpc.qwallet.regbind.IGetFaceTokenReq): trpc.qwallet.regbind.GetFaceTokenReq;

                /**
                 * Encodes the specified GetFaceTokenReq message. Does not implicitly {@link trpc.qwallet.regbind.GetFaceTokenReq.verify|verify} messages.
                 * @param message GetFaceTokenReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qwallet.regbind.IGetFaceTokenReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetFaceTokenReq message, length delimited. Does not implicitly {@link trpc.qwallet.regbind.GetFaceTokenReq.verify|verify} messages.
                 * @param message GetFaceTokenReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qwallet.regbind.IGetFaceTokenReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetFaceTokenReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetFaceTokenReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qwallet.regbind.GetFaceTokenReq;

                /**
                 * Decodes a GetFaceTokenReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetFaceTokenReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qwallet.regbind.GetFaceTokenReq;

                /**
                 * Verifies a GetFaceTokenReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetFaceTokenReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetFaceTokenReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qwallet.regbind.GetFaceTokenReq;

                /**
                 * Creates a plain object from a GetFaceTokenReq message. Also converts values to other types if specified.
                 * @param message GetFaceTokenReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qwallet.regbind.GetFaceTokenReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetFaceTokenReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetFaceTokenReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetFaceTokenRsp. */
            interface IGetFaceTokenRsp {

                /** GetFaceTokenRsp tokenId */
                tokenId?: (string|null);

                /** GetFaceTokenRsp channelInfo */
                channelInfo?: (string|null);
            }

            /** Represents a GetFaceTokenRsp. */
            class GetFaceTokenRsp implements IGetFaceTokenRsp {

                /**
                 * Constructs a new GetFaceTokenRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qwallet.regbind.IGetFaceTokenRsp);

                /** GetFaceTokenRsp tokenId. */
                public tokenId: string;

                /** GetFaceTokenRsp channelInfo. */
                public channelInfo: string;

                /**
                 * Creates a new GetFaceTokenRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetFaceTokenRsp instance
                 */
                public static create(properties?: trpc.qwallet.regbind.IGetFaceTokenRsp): trpc.qwallet.regbind.GetFaceTokenRsp;

                /**
                 * Encodes the specified GetFaceTokenRsp message. Does not implicitly {@link trpc.qwallet.regbind.GetFaceTokenRsp.verify|verify} messages.
                 * @param message GetFaceTokenRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qwallet.regbind.IGetFaceTokenRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetFaceTokenRsp message, length delimited. Does not implicitly {@link trpc.qwallet.regbind.GetFaceTokenRsp.verify|verify} messages.
                 * @param message GetFaceTokenRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qwallet.regbind.IGetFaceTokenRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetFaceTokenRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetFaceTokenRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qwallet.regbind.GetFaceTokenRsp;

                /**
                 * Decodes a GetFaceTokenRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetFaceTokenRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qwallet.regbind.GetFaceTokenRsp;

                /**
                 * Verifies a GetFaceTokenRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetFaceTokenRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetFaceTokenRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qwallet.regbind.GetFaceTokenRsp;

                /**
                 * Creates a plain object from a GetFaceTokenRsp message. Also converts values to other types if specified.
                 * @param message GetFaceTokenRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qwallet.regbind.GetFaceTokenRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetFaceTokenRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetFaceTokenRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }
    }

    /** Namespace qqhb. */
    namespace qqhb {

        /** Namespace access. */
        namespace access {

            /** Represents a MqqHbTrpc */
            class MqqHbTrpc extends $protobuf.rpc.Service {

                /**
                 * Constructs a new MqqHbTrpc service.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 */
                constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

                /**
                 * Creates new MqqHbTrpc service using the specified rpc implementation.
                 * @param rpcImpl RPC implementation
                 * @param [requestDelimited=false] Whether requests are length-delimited
                 * @param [responseDelimited=false] Whether responses are length-delimited
                 * @returns RPC service. Useful where requests and/or responses are streamed.
                 */
                public static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): MqqHbTrpc;

                /**
                 * Calls HBPreGrab.
                 * @param request HBPreGrabReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and HBPreGrabRsp
                 */
                public hBPreGrab(request: trpc.qqhb.access.IHBPreGrabReq, callback: trpc.qqhb.access.MqqHbTrpc.HBPreGrabCallback): void;

                /**
                 * Calls HBPreGrab.
                 * @param request HBPreGrabReq message or plain object
                 * @returns Promise
                 */
                public hBPreGrab(request: trpc.qqhb.access.IHBPreGrabReq): Promise<trpc.qqhb.access.HBPreGrabRsp>;

                /**
                 * Calls HBGrab.
                 * @param request HBGrabReq message or plain object
                 * @param callback Node-style callback called with the error, if any, and HBGrabRsp
                 */
                public hBGrab(request: trpc.qqhb.access.IHBGrabReq, callback: trpc.qqhb.access.MqqHbTrpc.HBGrabCallback): void;

                /**
                 * Calls HBGrab.
                 * @param request HBGrabReq message or plain object
                 * @returns Promise
                 */
                public hBGrab(request: trpc.qqhb.access.IHBGrabReq): Promise<trpc.qqhb.access.HBGrabRsp>;
            }

            namespace MqqHbTrpc {

                /**
                 * Callback as used by {@link trpc.qqhb.access.MqqHbTrpc#hBPreGrab}.
                 * @param error Error, if any
                 * @param [response] HBPreGrabRsp
                 */
                type HBPreGrabCallback = (error: (Error|null), response?: trpc.qqhb.access.HBPreGrabRsp) => void;

                /**
                 * Callback as used by {@link trpc.qqhb.access.MqqHbTrpc#hBGrab}.
                 * @param error Error, if any
                 * @param [response] HBGrabRsp
                 */
                type HBGrabCallback = (error: (Error|null), response?: trpc.qqhb.access.HBGrabRsp) => void;
            }

            /** Properties of a HBPreGrabReq. */
            interface IHBPreGrabReq {

                /** HBPreGrabReq listid */
                listid?: (string|null);

                /** HBPreGrabReq groupType */
                groupType?: (trpc.qqhb.access.AIOType|null);

                /** HBPreGrabReq groupid */
                groupid?: (string|null);

                /** HBPreGrabReq guild */
                guild?: (trpc.qqhb.access.IGuildID|null);

                /** HBPreGrabReq auth */
                auth?: (trpc.qqhb.access.IAuth|null);
            }

            /** Represents a HBPreGrabReq. */
            class HBPreGrabReq implements IHBPreGrabReq {

                /**
                 * Constructs a new HBPreGrabReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqhb.access.IHBPreGrabReq);

                /** HBPreGrabReq listid. */
                public listid: string;

                /** HBPreGrabReq groupType. */
                public groupType: trpc.qqhb.access.AIOType;

                /** HBPreGrabReq groupid. */
                public groupid: string;

                /** HBPreGrabReq guild. */
                public guild?: (trpc.qqhb.access.IGuildID|null);

                /** HBPreGrabReq auth. */
                public auth?: (trpc.qqhb.access.IAuth|null);

                /**
                 * Creates a new HBPreGrabReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns HBPreGrabReq instance
                 */
                public static create(properties?: trpc.qqhb.access.IHBPreGrabReq): trpc.qqhb.access.HBPreGrabReq;

                /**
                 * Encodes the specified HBPreGrabReq message. Does not implicitly {@link trpc.qqhb.access.HBPreGrabReq.verify|verify} messages.
                 * @param message HBPreGrabReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqhb.access.IHBPreGrabReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified HBPreGrabReq message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBPreGrabReq.verify|verify} messages.
                 * @param message HBPreGrabReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqhb.access.IHBPreGrabReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a HBPreGrabReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns HBPreGrabReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqhb.access.HBPreGrabReq;

                /**
                 * Decodes a HBPreGrabReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns HBPreGrabReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqhb.access.HBPreGrabReq;

                /**
                 * Verifies a HBPreGrabReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a HBPreGrabReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns HBPreGrabReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqhb.access.HBPreGrabReq;

                /**
                 * Creates a plain object from a HBPreGrabReq message. Also converts values to other types if specified.
                 * @param message HBPreGrabReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqhb.access.HBPreGrabReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this HBPreGrabReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for HBPreGrabReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a HBPreGrabRsp. */
            interface IHBPreGrabRsp {

                /** HBPreGrabRsp state */
                state?: (trpc.qqhb.access.EnvState|null);

                /** HBPreGrabRsp preGrapToken */
                preGrapToken?: (string|null);

                /** HBPreGrabRsp sendObject */
                sendObject?: (trpc.qqhb.access.IHBGrabDetail|null);
            }

            /** Represents a HBPreGrabRsp. */
            class HBPreGrabRsp implements IHBPreGrabRsp {

                /**
                 * Constructs a new HBPreGrabRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqhb.access.IHBPreGrabRsp);

                /** HBPreGrabRsp state. */
                public state: trpc.qqhb.access.EnvState;

                /** HBPreGrabRsp preGrapToken. */
                public preGrapToken: string;

                /** HBPreGrabRsp sendObject. */
                public sendObject?: (trpc.qqhb.access.IHBGrabDetail|null);

                /**
                 * Creates a new HBPreGrabRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns HBPreGrabRsp instance
                 */
                public static create(properties?: trpc.qqhb.access.IHBPreGrabRsp): trpc.qqhb.access.HBPreGrabRsp;

                /**
                 * Encodes the specified HBPreGrabRsp message. Does not implicitly {@link trpc.qqhb.access.HBPreGrabRsp.verify|verify} messages.
                 * @param message HBPreGrabRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqhb.access.IHBPreGrabRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified HBPreGrabRsp message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBPreGrabRsp.verify|verify} messages.
                 * @param message HBPreGrabRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqhb.access.IHBPreGrabRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a HBPreGrabRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns HBPreGrabRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqhb.access.HBPreGrabRsp;

                /**
                 * Decodes a HBPreGrabRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns HBPreGrabRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqhb.access.HBPreGrabRsp;

                /**
                 * Verifies a HBPreGrabRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a HBPreGrabRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns HBPreGrabRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqhb.access.HBPreGrabRsp;

                /**
                 * Creates a plain object from a HBPreGrabRsp message. Also converts values to other types if specified.
                 * @param message HBPreGrabRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqhb.access.HBPreGrabRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this HBPreGrabRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for HBPreGrabRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a HBGrabReq. */
            interface IHBGrabReq {

                /** HBGrabReq listid */
                listid?: (string|null);

                /** HBGrabReq groupType */
                groupType?: (trpc.qqhb.access.AIOType|null);

                /** HBGrabReq groupid */
                groupid?: (string|null);

                /** HBGrabReq guild */
                guild?: (trpc.qqhb.access.IGuildID|null);

                /** HBGrabReq name */
                name?: (string|null);

                /** HBGrabReq laterFill */
                laterFill?: (string|null);

                /** HBGrabReq channel */
                channel?: (trpc.qqhb.access.OrderChannel|null);

                /** HBGrabReq msg */
                msg?: (trpc.qqhb.access.IMsg|null);

                /** HBGrabReq answer */
                answer?: (string|null);

                /** HBGrabReq hbFrom */
                hbFrom?: (trpc.qqhb.access.HbFromType|null);

                /** HBGrabReq preGrabToken */
                preGrabToken?: (string|null);

                /** HBGrabReq auth */
                auth?: (trpc.qqhb.access.IAuth|null);

                /** HBGrabReq payFlag */
                payFlag?: (trpc.qqhb.access.PayFlag|null);

                /** HBGrabReq sendUin */
                sendUin?: (string|null);
            }

            /** Represents a HBGrabReq. */
            class HBGrabReq implements IHBGrabReq {

                /**
                 * Constructs a new HBGrabReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqhb.access.IHBGrabReq);

                /** HBGrabReq listid. */
                public listid: string;

                /** HBGrabReq groupType. */
                public groupType: trpc.qqhb.access.AIOType;

                /** HBGrabReq groupid. */
                public groupid: string;

                /** HBGrabReq guild. */
                public guild?: (trpc.qqhb.access.IGuildID|null);

                /** HBGrabReq name. */
                public name: string;

                /** HBGrabReq laterFill. */
                public laterFill: string;

                /** HBGrabReq channel. */
                public channel: trpc.qqhb.access.OrderChannel;

                /** HBGrabReq msg. */
                public msg?: (trpc.qqhb.access.IMsg|null);

                /** HBGrabReq answer. */
                public answer: string;

                /** HBGrabReq hbFrom. */
                public hbFrom: trpc.qqhb.access.HbFromType;

                /** HBGrabReq preGrabToken. */
                public preGrabToken: string;

                /** HBGrabReq auth. */
                public auth?: (trpc.qqhb.access.IAuth|null);

                /** HBGrabReq payFlag. */
                public payFlag: trpc.qqhb.access.PayFlag;

                /** HBGrabReq sendUin. */
                public sendUin: string;

                /**
                 * Creates a new HBGrabReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns HBGrabReq instance
                 */
                public static create(properties?: trpc.qqhb.access.IHBGrabReq): trpc.qqhb.access.HBGrabReq;

                /**
                 * Encodes the specified HBGrabReq message. Does not implicitly {@link trpc.qqhb.access.HBGrabReq.verify|verify} messages.
                 * @param message HBGrabReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqhb.access.IHBGrabReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified HBGrabReq message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBGrabReq.verify|verify} messages.
                 * @param message HBGrabReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqhb.access.IHBGrabReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a HBGrabReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns HBGrabReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqhb.access.HBGrabReq;

                /**
                 * Decodes a HBGrabReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns HBGrabReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqhb.access.HBGrabReq;

                /**
                 * Verifies a HBGrabReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a HBGrabReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns HBGrabReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqhb.access.HBGrabReq;

                /**
                 * Creates a plain object from a HBGrabReq message. Also converts values to other types if specified.
                 * @param message HBGrabReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqhb.access.HBGrabReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this HBGrabReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for HBGrabReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a HBGrabRsp. */
            interface IHBGrabRsp {

                /** HBGrabRsp state */
                state?: (trpc.qqhb.access.EnvState|null);

                /** HBGrabRsp amount */
                amount?: (number|Long|null);

                /** HBGrabRsp sendObject */
                sendObject?: (trpc.qqhb.access.IHBGrabDetail|null);

                /** HBGrabRsp needRealname */
                needRealname?: (boolean|null);
            }

            /** Represents a HBGrabRsp. */
            class HBGrabRsp implements IHBGrabRsp {

                /**
                 * Constructs a new HBGrabRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqhb.access.IHBGrabRsp);

                /** HBGrabRsp state. */
                public state: trpc.qqhb.access.EnvState;

                /** HBGrabRsp amount. */
                public amount: (number|Long);

                /** HBGrabRsp sendObject. */
                public sendObject?: (trpc.qqhb.access.IHBGrabDetail|null);

                /** HBGrabRsp needRealname. */
                public needRealname: boolean;

                /**
                 * Creates a new HBGrabRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns HBGrabRsp instance
                 */
                public static create(properties?: trpc.qqhb.access.IHBGrabRsp): trpc.qqhb.access.HBGrabRsp;

                /**
                 * Encodes the specified HBGrabRsp message. Does not implicitly {@link trpc.qqhb.access.HBGrabRsp.verify|verify} messages.
                 * @param message HBGrabRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqhb.access.IHBGrabRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified HBGrabRsp message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBGrabRsp.verify|verify} messages.
                 * @param message HBGrabRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqhb.access.IHBGrabRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a HBGrabRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns HBGrabRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqhb.access.HBGrabRsp;

                /**
                 * Decodes a HBGrabRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns HBGrabRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqhb.access.HBGrabRsp;

                /**
                 * Verifies a HBGrabRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a HBGrabRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns HBGrabRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqhb.access.HBGrabRsp;

                /**
                 * Creates a plain object from a HBGrabRsp message. Also converts values to other types if specified.
                 * @param message HBGrabRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqhb.access.HBGrabRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this HBGrabRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for HBGrabRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a HBGrabDetail. */
            interface IHBGrabDetail {

                /** HBGrabDetail sendUin */
                sendUin?: (string|null);

                /** HBGrabDetail sendTinyid */
                sendTinyid?: (string|null);

                /** HBGrabDetail sendName */
                sendName?: (string|null);

                /** HBGrabDetail channel */
                channel?: (trpc.qqhb.access.OrderChannel|null);

                /** HBGrabDetail busType */
                busType?: (string|null);

                /** HBGrabDetail wishing */
                wishing?: (string|null);

                /** HBGrabDetail type */
                type?: (string|null);

                /** HBGrabDetail grabUinList */
                grabUinList?: (string|null);

                /** HBGrabDetail listid */
                listid?: (string|null);

                /** HBGrabDetail isOwner */
                isOwner?: (boolean|null);

                /** HBGrabDetail isFirstGrap */
                isFirstGrap?: (boolean|null);

                /** HBGrabDetail payType */
                payType?: (trpc.qqhb.access.PayType|null);

                /** HBGrabDetail totalAmount */
                totalAmount?: (number|Long|null);

                /** HBGrabDetail totalNum */
                totalNum?: (number|Long|null);

                /** HBGrabDetail recvAmount */
                recvAmount?: (number|Long|null);

                /** HBGrabDetail recvNum */
                recvNum?: (number|Long|null);
            }

            /** Represents a HBGrabDetail. */
            class HBGrabDetail implements IHBGrabDetail {

                /**
                 * Constructs a new HBGrabDetail.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqhb.access.IHBGrabDetail);

                /** HBGrabDetail sendUin. */
                public sendUin: string;

                /** HBGrabDetail sendTinyid. */
                public sendTinyid: string;

                /** HBGrabDetail sendName. */
                public sendName: string;

                /** HBGrabDetail channel. */
                public channel: trpc.qqhb.access.OrderChannel;

                /** HBGrabDetail busType. */
                public busType: string;

                /** HBGrabDetail wishing. */
                public wishing: string;

                /** HBGrabDetail type. */
                public type: string;

                /** HBGrabDetail grabUinList. */
                public grabUinList: string;

                /** HBGrabDetail listid. */
                public listid: string;

                /** HBGrabDetail isOwner. */
                public isOwner: boolean;

                /** HBGrabDetail isFirstGrap. */
                public isFirstGrap: boolean;

                /** HBGrabDetail payType. */
                public payType: trpc.qqhb.access.PayType;

                /** HBGrabDetail totalAmount. */
                public totalAmount: (number|Long);

                /** HBGrabDetail totalNum. */
                public totalNum: (number|Long);

                /** HBGrabDetail recvAmount. */
                public recvAmount: (number|Long);

                /** HBGrabDetail recvNum. */
                public recvNum: (number|Long);

                /**
                 * Creates a new HBGrabDetail instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns HBGrabDetail instance
                 */
                public static create(properties?: trpc.qqhb.access.IHBGrabDetail): trpc.qqhb.access.HBGrabDetail;

                /**
                 * Encodes the specified HBGrabDetail message. Does not implicitly {@link trpc.qqhb.access.HBGrabDetail.verify|verify} messages.
                 * @param message HBGrabDetail message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqhb.access.IHBGrabDetail, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified HBGrabDetail message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBGrabDetail.verify|verify} messages.
                 * @param message HBGrabDetail message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqhb.access.IHBGrabDetail, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a HBGrabDetail message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns HBGrabDetail
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqhb.access.HBGrabDetail;

                /**
                 * Decodes a HBGrabDetail message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns HBGrabDetail
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqhb.access.HBGrabDetail;

                /**
                 * Verifies a HBGrabDetail message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a HBGrabDetail message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns HBGrabDetail
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqhb.access.HBGrabDetail;

                /**
                 * Creates a plain object from a HBGrabDetail message. Also converts values to other types if specified.
                 * @param message HBGrabDetail
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqhb.access.HBGrabDetail, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this HBGrabDetail to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for HBGrabDetail
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Msg. */
            interface IMsg {

                /** Msg seq */
                seq?: (string|null);

                /** Msg id */
                id?: (string|null);

                /** Msg md5 */
                md5?: (string|null);
            }

            /** Represents a Msg. */
            class Msg implements IMsg {

                /**
                 * Constructs a new Msg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqhb.access.IMsg);

                /** Msg seq. */
                public seq: string;

                /** Msg id. */
                public id: string;

                /** Msg md5. */
                public md5: string;

                /**
                 * Creates a new Msg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Msg instance
                 */
                public static create(properties?: trpc.qqhb.access.IMsg): trpc.qqhb.access.Msg;

                /**
                 * Encodes the specified Msg message. Does not implicitly {@link trpc.qqhb.access.Msg.verify|verify} messages.
                 * @param message Msg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqhb.access.IMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Msg message, length delimited. Does not implicitly {@link trpc.qqhb.access.Msg.verify|verify} messages.
                 * @param message Msg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqhb.access.IMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Msg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Msg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqhb.access.Msg;

                /**
                 * Decodes a Msg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Msg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqhb.access.Msg;

                /**
                 * Verifies a Msg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Msg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Msg
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqhb.access.Msg;

                /**
                 * Creates a plain object from a Msg message. Also converts values to other types if specified.
                 * @param message Msg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqhb.access.Msg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Msg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Msg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GuildID. */
            interface IGuildID {

                /** GuildID guildId */
                guildId?: (string|null);

                /** GuildID subGuildId */
                subGuildId?: (string|null);

                /** GuildID tinyid */
                tinyid?: (string|null);
            }

            /** Represents a GuildID. */
            class GuildID implements IGuildID {

                /**
                 * Constructs a new GuildID.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqhb.access.IGuildID);

                /** GuildID guildId. */
                public guildId: string;

                /** GuildID subGuildId. */
                public subGuildId: string;

                /** GuildID tinyid. */
                public tinyid: string;

                /**
                 * Creates a new GuildID instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GuildID instance
                 */
                public static create(properties?: trpc.qqhb.access.IGuildID): trpc.qqhb.access.GuildID;

                /**
                 * Encodes the specified GuildID message. Does not implicitly {@link trpc.qqhb.access.GuildID.verify|verify} messages.
                 * @param message GuildID message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqhb.access.IGuildID, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GuildID message, length delimited. Does not implicitly {@link trpc.qqhb.access.GuildID.verify|verify} messages.
                 * @param message GuildID message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqhb.access.IGuildID, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GuildID message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GuildID
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqhb.access.GuildID;

                /**
                 * Decodes a GuildID message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GuildID
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqhb.access.GuildID;

                /**
                 * Verifies a GuildID message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GuildID message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GuildID
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqhb.access.GuildID;

                /**
                 * Creates a plain object from a GuildID message. Also converts values to other types if specified.
                 * @param message GuildID
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqhb.access.GuildID, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GuildID to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GuildID
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an Auth. */
            interface IAuth {

                /** Auth authkey */
                authkey?: (string|null);

                /** Auth pcAuthkey */
                pcAuthkey?: (string|null);

                /** Auth hgSign */
                hgSign?: (string|null);
            }

            /** Represents an Auth. */
            class Auth implements IAuth {

                /**
                 * Constructs a new Auth.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqhb.access.IAuth);

                /** Auth authkey. */
                public authkey: string;

                /** Auth pcAuthkey. */
                public pcAuthkey: string;

                /** Auth hgSign. */
                public hgSign: string;

                /**
                 * Creates a new Auth instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Auth instance
                 */
                public static create(properties?: trpc.qqhb.access.IAuth): trpc.qqhb.access.Auth;

                /**
                 * Encodes the specified Auth message. Does not implicitly {@link trpc.qqhb.access.Auth.verify|verify} messages.
                 * @param message Auth message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqhb.access.IAuth, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Auth message, length delimited. Does not implicitly {@link trpc.qqhb.access.Auth.verify|verify} messages.
                 * @param message Auth message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqhb.access.IAuth, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an Auth message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Auth
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqhb.access.Auth;

                /**
                 * Decodes an Auth message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Auth
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqhb.access.Auth;

                /**
                 * Verifies an Auth message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an Auth message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Auth
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqhb.access.Auth;

                /**
                 * Creates a plain object from an Auth message. Also converts values to other types if specified.
                 * @param message Auth
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqhb.access.Auth, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Auth to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Auth
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** EnvState enum. */
            enum EnvState {
                NORMAL_RECV = 0,
                HAVE_RECV = 1,
                ALL_RECV = 2,
                EXPIRE = 3,
                NO_AUTH = 4,
                BRIEF_FULL = 5,
                SELF_CANNOT = 6,
                NO_CFT_USER = 7,
                UN_GRAP = 8,
                DATE_OVERDUE = 9,
                HAVE_RECV_POP = 10,
                CAN_RECV = 11,
                IDIOM_DISMATCH = 12,
                IDIOM_REPEAT = 13,
                POEM_END = 14,
                RAREWORD_FAIL = 15,
                HBCAN_OPEN = 16
            }

            /** PayFlag enum. */
            enum PayFlag {
                QQ = 0,
                WX = 1
            }

            /** PayType enum. */
            enum PayType {
                BALANCE = 0,
                BANKCARD = 1
            }

            /** HbFromType enum. */
            enum HbFromType {
                NA = 0,
                WZRY = 1,
                GAME = 2,
                H5 = 100
            }

            /** OrderChannel enum. */
            enum OrderChannel {
                UNKNOWN = 0,
                PERSONAL = 1,
                MECHANT = 2,
                QIYE = 4,
                NAMELESS = 5,
                PASSWORD = 6,
                VIP = 8,
                NONAME = 16,
                PASSWD = 32,
                REDHELPER = 64,
                FEED_REWORD = 128,
                BIGV_REWORD = 256,
                FEED_VISTOR = 512,
                DIRECTION = 1024,
                F2F_QRCODE = 2048,
                LBS = 4096,
                CHAT = 8192,
                VIDEO_CHAT = 16384,
                VIDEO_REWORD = 32768,
                PASSWD_VOICE = 65536,
                PASSWD_SONG = 131072,
                EMOTICON = 262144,
                IDIOM = 524288,
                DRAW = 1000001,
                KUAKUA = 1000002,
                RAREWORD = 1000003,
                BIRTHDAY = 1000004,
                FESTIVAL = 1000005,
                BACK_VIPGIFT = 2000000
            }

            /** AIOType enum. */
            enum AIOType {
                UIN = 0,
                GROUP = 1,
                GUILD = 11
            }
        }
    }

    /** Namespace qpay. */
    namespace qpay {

        /** Namespace homepage2. */
        namespace homepage2 {

            /** Properties of a GetHomepageReq. */
            interface IGetHomepageReq {

                /** GetHomepageReq head */
                head?: (trpc.qpay.homepage2.IHead|null);
            }

            /** Represents a GetHomepageReq. */
            class GetHomepageReq implements IGetHomepageReq {

                /**
                 * Constructs a new GetHomepageReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetHomepageReq);

                /** GetHomepageReq head. */
                public head?: (trpc.qpay.homepage2.IHead|null);

                /**
                 * Creates a new GetHomepageReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetHomepageReq instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetHomepageReq): trpc.qpay.homepage2.GetHomepageReq;

                /**
                 * Encodes the specified GetHomepageReq message. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageReq.verify|verify} messages.
                 * @param message GetHomepageReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetHomepageReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetHomepageReq message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageReq.verify|verify} messages.
                 * @param message GetHomepageReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetHomepageReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetHomepageReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetHomepageReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetHomepageReq;

                /**
                 * Decodes a GetHomepageReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetHomepageReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetHomepageReq;

                /**
                 * Verifies a GetHomepageReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetHomepageReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetHomepageReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetHomepageReq;

                /**
                 * Creates a plain object from a GetHomepageReq message. Also converts values to other types if specified.
                 * @param message GetHomepageReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetHomepageReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetHomepageReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetHomepageReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetHomepageRsp. */
            interface IGetHomepageRsp {

                /** GetHomepageRsp topApps */
                topApps?: (trpc.qpay.homepage2.IAppInfo[]|null);

                /** GetHomepageRsp apps */
                apps?: (trpc.qpay.homepage2.IAppInfo[]|null);

                /** GetHomepageRsp belts */
                belts?: (trpc.qpay.homepage2.IBelt[]|null);

                /** GetHomepageRsp assets */
                assets?: (trpc.qpay.homepage2.IVirtualAsset[]|null);

                /** GetHomepageRsp declaim */
                declaim?: (trpc.qpay.homepage2.IDeclaim|null);

                /** GetHomepageRsp h5 */
                h5?: (trpc.qpay.homepage2.IH5|null);

                /** GetHomepageRsp virtualEntities */
                virtualEntities?: (trpc.qpay.homepage2.IVirtualEntity[]|null);

                /** GetHomepageRsp control */
                control?: (trpc.qpay.homepage2.IControl|null);

                /** GetHomepageRsp operationApps */
                operationApps?: (trpc.qpay.homepage2.IAppInfo[]|null);
            }

            /** Represents a GetHomepageRsp. */
            class GetHomepageRsp implements IGetHomepageRsp {

                /**
                 * Constructs a new GetHomepageRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetHomepageRsp);

                /** GetHomepageRsp topApps. */
                public topApps: trpc.qpay.homepage2.IAppInfo[];

                /** GetHomepageRsp apps. */
                public apps: trpc.qpay.homepage2.IAppInfo[];

                /** GetHomepageRsp belts. */
                public belts: trpc.qpay.homepage2.IBelt[];

                /** GetHomepageRsp assets. */
                public assets: trpc.qpay.homepage2.IVirtualAsset[];

                /** GetHomepageRsp declaim. */
                public declaim?: (trpc.qpay.homepage2.IDeclaim|null);

                /** GetHomepageRsp h5. */
                public h5?: (trpc.qpay.homepage2.IH5|null);

                /** GetHomepageRsp virtualEntities. */
                public virtualEntities: trpc.qpay.homepage2.IVirtualEntity[];

                /** GetHomepageRsp control. */
                public control?: (trpc.qpay.homepage2.IControl|null);

                /** GetHomepageRsp operationApps. */
                public operationApps: trpc.qpay.homepage2.IAppInfo[];

                /**
                 * Creates a new GetHomepageRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetHomepageRsp instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetHomepageRsp): trpc.qpay.homepage2.GetHomepageRsp;

                /**
                 * Encodes the specified GetHomepageRsp message. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageRsp.verify|verify} messages.
                 * @param message GetHomepageRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetHomepageRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetHomepageRsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageRsp.verify|verify} messages.
                 * @param message GetHomepageRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetHomepageRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetHomepageRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetHomepageRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetHomepageRsp;

                /**
                 * Decodes a GetHomepageRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetHomepageRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetHomepageRsp;

                /**
                 * Verifies a GetHomepageRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetHomepageRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetHomepageRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetHomepageRsp;

                /**
                 * Creates a plain object from a GetHomepageRsp message. Also converts values to other types if specified.
                 * @param message GetHomepageRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetHomepageRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetHomepageRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetHomepageRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetHomepageV2Req. */
            interface IGetHomepageV2Req {

                /** GetHomepageV2Req head */
                head?: (trpc.qpay.homepage2.IHead|null);
            }

            /** Represents a GetHomepageV2Req. */
            class GetHomepageV2Req implements IGetHomepageV2Req {

                /**
                 * Constructs a new GetHomepageV2Req.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetHomepageV2Req);

                /** GetHomepageV2Req head. */
                public head?: (trpc.qpay.homepage2.IHead|null);

                /**
                 * Creates a new GetHomepageV2Req instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetHomepageV2Req instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetHomepageV2Req): trpc.qpay.homepage2.GetHomepageV2Req;

                /**
                 * Encodes the specified GetHomepageV2Req message. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageV2Req.verify|verify} messages.
                 * @param message GetHomepageV2Req message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetHomepageV2Req, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetHomepageV2Req message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageV2Req.verify|verify} messages.
                 * @param message GetHomepageV2Req message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetHomepageV2Req, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetHomepageV2Req message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetHomepageV2Req
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetHomepageV2Req;

                /**
                 * Decodes a GetHomepageV2Req message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetHomepageV2Req
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetHomepageV2Req;

                /**
                 * Verifies a GetHomepageV2Req message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetHomepageV2Req message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetHomepageV2Req
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetHomepageV2Req;

                /**
                 * Creates a plain object from a GetHomepageV2Req message. Also converts values to other types if specified.
                 * @param message GetHomepageV2Req
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetHomepageV2Req, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetHomepageV2Req to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetHomepageV2Req
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetHomepageV2Rsp. */
            interface IGetHomepageV2Rsp {

                /** GetHomepageV2Rsp payCodeApp */
                payCodeApp?: (trpc.qpay.homepage2.IAppInfo|null);

                /** GetHomepageV2Rsp topApps */
                topApps?: (trpc.qpay.homepage2.IAppInfo[]|null);

                /** GetHomepageV2Rsp assets */
                assets?: (trpc.qpay.homepage2.IVirtualAsset[]|null);

                /** GetHomepageV2Rsp financeAppGroup */
                financeAppGroup?: (trpc.qpay.homepage2.IAppGroup|null);

                /** GetHomepageV2Rsp lifeAppGroup */
                lifeAppGroup?: (trpc.qpay.homepage2.IAppGroup|null);

                /** GetHomepageV2Rsp belts */
                belts?: (trpc.qpay.homepage2.IBelt[]|null);

                /** GetHomepageV2Rsp declaim */
                declaim?: (trpc.qpay.homepage2.IDeclaim|null);

                /** GetHomepageV2Rsp h5 */
                h5?: (trpc.qpay.homepage2.IH5|null);

                /** GetHomepageV2Rsp virtualEntities */
                virtualEntities?: (trpc.qpay.homepage2.IVirtualEntity[]|null);

                /** GetHomepageV2Rsp redDots */
                redDots?: (trpc.qpay.homepage2.IRedDot[]|null);
            }

            /** Represents a GetHomepageV2Rsp. */
            class GetHomepageV2Rsp implements IGetHomepageV2Rsp {

                /**
                 * Constructs a new GetHomepageV2Rsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetHomepageV2Rsp);

                /** GetHomepageV2Rsp payCodeApp. */
                public payCodeApp?: (trpc.qpay.homepage2.IAppInfo|null);

                /** GetHomepageV2Rsp topApps. */
                public topApps: trpc.qpay.homepage2.IAppInfo[];

                /** GetHomepageV2Rsp assets. */
                public assets: trpc.qpay.homepage2.IVirtualAsset[];

                /** GetHomepageV2Rsp financeAppGroup. */
                public financeAppGroup?: (trpc.qpay.homepage2.IAppGroup|null);

                /** GetHomepageV2Rsp lifeAppGroup. */
                public lifeAppGroup?: (trpc.qpay.homepage2.IAppGroup|null);

                /** GetHomepageV2Rsp belts. */
                public belts: trpc.qpay.homepage2.IBelt[];

                /** GetHomepageV2Rsp declaim. */
                public declaim?: (trpc.qpay.homepage2.IDeclaim|null);

                /** GetHomepageV2Rsp h5. */
                public h5?: (trpc.qpay.homepage2.IH5|null);

                /** GetHomepageV2Rsp virtualEntities. */
                public virtualEntities: trpc.qpay.homepage2.IVirtualEntity[];

                /** GetHomepageV2Rsp redDots. */
                public redDots: trpc.qpay.homepage2.IRedDot[];

                /**
                 * Creates a new GetHomepageV2Rsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetHomepageV2Rsp instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetHomepageV2Rsp): trpc.qpay.homepage2.GetHomepageV2Rsp;

                /**
                 * Encodes the specified GetHomepageV2Rsp message. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageV2Rsp.verify|verify} messages.
                 * @param message GetHomepageV2Rsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetHomepageV2Rsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetHomepageV2Rsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageV2Rsp.verify|verify} messages.
                 * @param message GetHomepageV2Rsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetHomepageV2Rsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetHomepageV2Rsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetHomepageV2Rsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetHomepageV2Rsp;

                /**
                 * Decodes a GetHomepageV2Rsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetHomepageV2Rsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetHomepageV2Rsp;

                /**
                 * Verifies a GetHomepageV2Rsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetHomepageV2Rsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetHomepageV2Rsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetHomepageV2Rsp;

                /**
                 * Creates a plain object from a GetHomepageV2Rsp message. Also converts values to other types if specified.
                 * @param message GetHomepageV2Rsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetHomepageV2Rsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetHomepageV2Rsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetHomepageV2Rsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an AppGroup. */
            interface IAppGroup {

                /** AppGroup title */
                title?: (string|null);

                /** AppGroup apps */
                apps?: (trpc.qpay.homepage2.IAppInfo[]|null);
            }

            /** Represents an AppGroup. */
            class AppGroup implements IAppGroup {

                /**
                 * Constructs a new AppGroup.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IAppGroup);

                /** AppGroup title. */
                public title: string;

                /** AppGroup apps. */
                public apps: trpc.qpay.homepage2.IAppInfo[];

                /**
                 * Creates a new AppGroup instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns AppGroup instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IAppGroup): trpc.qpay.homepage2.AppGroup;

                /**
                 * Encodes the specified AppGroup message. Does not implicitly {@link trpc.qpay.homepage2.AppGroup.verify|verify} messages.
                 * @param message AppGroup message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IAppGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified AppGroup message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.AppGroup.verify|verify} messages.
                 * @param message AppGroup message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IAppGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an AppGroup message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns AppGroup
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.AppGroup;

                /**
                 * Decodes an AppGroup message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns AppGroup
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.AppGroup;

                /**
                 * Verifies an AppGroup message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an AppGroup message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns AppGroup
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.AppGroup;

                /**
                 * Creates a plain object from an AppGroup message. Also converts values to other types if specified.
                 * @param message AppGroup
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.AppGroup, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this AppGroup to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for AppGroup
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ABTest. */
            interface IABTest {

                /** ABTest expName */
                expName?: (string|null);

                /** ABTest expVersionKey */
                expVersionKey?: (string|null);

                /** ABTest paramsJson */
                paramsJson?: (string|null);
            }

            /** Represents a ABTest. */
            class ABTest implements IABTest {

                /**
                 * Constructs a new ABTest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IABTest);

                /** ABTest expName. */
                public expName: string;

                /** ABTest expVersionKey. */
                public expVersionKey: string;

                /** ABTest paramsJson. */
                public paramsJson: string;

                /**
                 * Creates a new ABTest instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ABTest instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IABTest): trpc.qpay.homepage2.ABTest;

                /**
                 * Encodes the specified ABTest message. Does not implicitly {@link trpc.qpay.homepage2.ABTest.verify|verify} messages.
                 * @param message ABTest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IABTest, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ABTest message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.ABTest.verify|verify} messages.
                 * @param message ABTest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IABTest, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ABTest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ABTest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.ABTest;

                /**
                 * Decodes a ABTest message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ABTest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.ABTest;

                /**
                 * Verifies a ABTest message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ABTest message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ABTest
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.ABTest;

                /**
                 * Creates a plain object from a ABTest message. Also converts values to other types if specified.
                 * @param message ABTest
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.ABTest, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ABTest to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ABTest
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Head. */
            interface IHead {

                /** Head qyySwitch */
                qyySwitch?: (boolean|null);

                /** Head isYouthMode */
                isYouthMode?: (boolean|null);

                /** Head phoneModel */
                phoneModel?: (string|null);

                /** Head memorySize */
                memorySize?: (number|null);

                /** Head cpuType */
                cpuType?: (string|null);

                /** Head cpuMaxFreq */
                cpuMaxFreq?: (number|null);

                /** Head cpuCoreNum */
                cpuCoreNum?: (number|null);

                /** Head abtest */
                abtest?: (trpc.qpay.homepage2.IABTest[]|null);

                /** Head careModel */
                careModel?: (boolean|null);
            }

            /** Represents a Head. */
            class Head implements IHead {

                /**
                 * Constructs a new Head.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IHead);

                /** Head qyySwitch. */
                public qyySwitch: boolean;

                /** Head isYouthMode. */
                public isYouthMode: boolean;

                /** Head phoneModel. */
                public phoneModel: string;

                /** Head memorySize. */
                public memorySize: number;

                /** Head cpuType. */
                public cpuType: string;

                /** Head cpuMaxFreq. */
                public cpuMaxFreq: number;

                /** Head cpuCoreNum. */
                public cpuCoreNum: number;

                /** Head abtest. */
                public abtest: trpc.qpay.homepage2.IABTest[];

                /** Head careModel. */
                public careModel: boolean;

                /**
                 * Creates a new Head instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Head instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IHead): trpc.qpay.homepage2.Head;

                /**
                 * Encodes the specified Head message. Does not implicitly {@link trpc.qpay.homepage2.Head.verify|verify} messages.
                 * @param message Head message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IHead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Head message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Head.verify|verify} messages.
                 * @param message Head message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IHead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Head message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Head
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.Head;

                /**
                 * Decodes a Head message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Head
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.Head;

                /**
                 * Verifies a Head message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Head message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Head
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.Head;

                /**
                 * Creates a plain object from a Head message. Also converts values to other types if specified.
                 * @param message Head
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.Head, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Head to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Head
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an AppInfo. */
            interface IAppInfo {

                /** AppInfo id */
                id?: (number|null);

                /** AppInfo type */
                type?: (number|null);

                /** AppInfo name */
                name?: (string|null);

                /** AppInfo url */
                url?: (string|null);

                /** AppInfo pv */
                pv?: (string|null);

                /** AppInfo icon */
                icon?: (string|null);

                /** AppInfo smallIcon */
                smallIcon?: (string|null);

                /** AppInfo market */
                market?: (trpc.qpay.homepage2.IMarket|null);

                /** AppInfo redPoint */
                redPoint?: (trpc.qpay.homepage2.IRedPoint|null);

                /** AppInfo companyName */
                companyName?: (string|null);

                /** AppInfo bitFlag */
                bitFlag?: (number|Long|null);

                /** AppInfo appId */
                appId?: (number|Long|null);

                /** AppInfo hasStatement */
                hasStatement?: (boolean|null);

                /** AppInfo background */
                background?: (string|null);

                /** AppInfo nightBackground */
                nightBackground?: (string|null);

                /** AppInfo desc */
                desc?: (string|null);
            }

            /** Represents an AppInfo. */
            class AppInfo implements IAppInfo {

                /**
                 * Constructs a new AppInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IAppInfo);

                /** AppInfo id. */
                public id: number;

                /** AppInfo type. */
                public type: number;

                /** AppInfo name. */
                public name: string;

                /** AppInfo url. */
                public url: string;

                /** AppInfo pv. */
                public pv: string;

                /** AppInfo icon. */
                public icon: string;

                /** AppInfo smallIcon. */
                public smallIcon: string;

                /** AppInfo market. */
                public market?: (trpc.qpay.homepage2.IMarket|null);

                /** AppInfo redPoint. */
                public redPoint?: (trpc.qpay.homepage2.IRedPoint|null);

                /** AppInfo companyName. */
                public companyName: string;

                /** AppInfo bitFlag. */
                public bitFlag: (number|Long);

                /** AppInfo appId. */
                public appId: (number|Long);

                /** AppInfo hasStatement. */
                public hasStatement: boolean;

                /** AppInfo background. */
                public background: string;

                /** AppInfo nightBackground. */
                public nightBackground: string;

                /** AppInfo desc. */
                public desc: string;

                /**
                 * Creates a new AppInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns AppInfo instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IAppInfo): trpc.qpay.homepage2.AppInfo;

                /**
                 * Encodes the specified AppInfo message. Does not implicitly {@link trpc.qpay.homepage2.AppInfo.verify|verify} messages.
                 * @param message AppInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IAppInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified AppInfo message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.AppInfo.verify|verify} messages.
                 * @param message AppInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IAppInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an AppInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns AppInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.AppInfo;

                /**
                 * Decodes an AppInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns AppInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.AppInfo;

                /**
                 * Verifies an AppInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an AppInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns AppInfo
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.AppInfo;

                /**
                 * Creates a plain object from an AppInfo message. Also converts values to other types if specified.
                 * @param message AppInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.AppInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this AppInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for AppInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a VirtualAsset. */
            interface IVirtualAsset {

                /** VirtualAsset title */
                title?: (string|null);

                /** VirtualAsset subTitle */
                subTitle?: (string|null);

                /** VirtualAsset icon */
                icon?: (string|null);

                /** VirtualAsset url */
                url?: (string|null);

                /** VirtualAsset type */
                type?: (number|null);
            }

            /** Represents a VirtualAsset. */
            class VirtualAsset implements IVirtualAsset {

                /**
                 * Constructs a new VirtualAsset.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IVirtualAsset);

                /** VirtualAsset title. */
                public title: string;

                /** VirtualAsset subTitle. */
                public subTitle: string;

                /** VirtualAsset icon. */
                public icon: string;

                /** VirtualAsset url. */
                public url: string;

                /** VirtualAsset type. */
                public type: number;

                /**
                 * Creates a new VirtualAsset instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns VirtualAsset instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IVirtualAsset): trpc.qpay.homepage2.VirtualAsset;

                /**
                 * Encodes the specified VirtualAsset message. Does not implicitly {@link trpc.qpay.homepage2.VirtualAsset.verify|verify} messages.
                 * @param message VirtualAsset message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IVirtualAsset, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified VirtualAsset message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.VirtualAsset.verify|verify} messages.
                 * @param message VirtualAsset message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IVirtualAsset, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a VirtualAsset message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns VirtualAsset
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.VirtualAsset;

                /**
                 * Decodes a VirtualAsset message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns VirtualAsset
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.VirtualAsset;

                /**
                 * Verifies a VirtualAsset message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a VirtualAsset message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns VirtualAsset
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.VirtualAsset;

                /**
                 * Creates a plain object from a VirtualAsset message. Also converts values to other types if specified.
                 * @param message VirtualAsset
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.VirtualAsset, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this VirtualAsset to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for VirtualAsset
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Declaim. */
            interface IDeclaim {

                /** Declaim statementTitle */
                statementTitle?: (string|null);

                /** Declaim statementContent */
                statementContent?: (string|null);

                /** Declaim statementBtnText */
                statementBtnText?: (string|null);
            }

            /** Represents a Declaim. */
            class Declaim implements IDeclaim {

                /**
                 * Constructs a new Declaim.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IDeclaim);

                /** Declaim statementTitle. */
                public statementTitle: string;

                /** Declaim statementContent. */
                public statementContent: string;

                /** Declaim statementBtnText. */
                public statementBtnText: string;

                /**
                 * Creates a new Declaim instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Declaim instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IDeclaim): trpc.qpay.homepage2.Declaim;

                /**
                 * Encodes the specified Declaim message. Does not implicitly {@link trpc.qpay.homepage2.Declaim.verify|verify} messages.
                 * @param message Declaim message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IDeclaim, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Declaim message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Declaim.verify|verify} messages.
                 * @param message Declaim message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IDeclaim, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Declaim message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Declaim
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.Declaim;

                /**
                 * Decodes a Declaim message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Declaim
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.Declaim;

                /**
                 * Verifies a Declaim message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Declaim message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Declaim
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.Declaim;

                /**
                 * Creates a plain object from a Declaim message. Also converts values to other types if specified.
                 * @param message Declaim
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.Declaim, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Declaim to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Declaim
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Belt. */
            interface IBelt {

                /** Belt id */
                id?: (number|null);

                /** Belt name */
                name?: (string|null);

                /** Belt url */
                url?: (string|null);

                /** Belt pv */
                pv?: (string|null);

                /** Belt icon */
                icon?: (string|null);

                /** Belt closeBtnType */
                closeBtnType?: (number|null);

                /** Belt closeBtnTitle */
                closeBtnTitle?: (string|null);

                /** Belt showCount */
                showCount?: (number|null);

                /** Belt type */
                type?: (number|null);

                /** Belt iconRedPointType */
                iconRedPointType?: (number|null);

                /** Belt iconRedPointUrl */
                iconRedPointUrl?: (string|null);

                /** Belt range */
                range?: (trpc.qpay.homepage2.IDateRange|null);

                /** Belt text */
                text?: (string|null);
            }

            /** Represents a Belt. */
            class Belt implements IBelt {

                /**
                 * Constructs a new Belt.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IBelt);

                /** Belt id. */
                public id: number;

                /** Belt name. */
                public name: string;

                /** Belt url. */
                public url: string;

                /** Belt pv. */
                public pv: string;

                /** Belt icon. */
                public icon: string;

                /** Belt closeBtnType. */
                public closeBtnType: number;

                /** Belt closeBtnTitle. */
                public closeBtnTitle: string;

                /** Belt showCount. */
                public showCount: number;

                /** Belt type. */
                public type: number;

                /** Belt iconRedPointType. */
                public iconRedPointType: number;

                /** Belt iconRedPointUrl. */
                public iconRedPointUrl: string;

                /** Belt range. */
                public range?: (trpc.qpay.homepage2.IDateRange|null);

                /** Belt text. */
                public text: string;

                /**
                 * Creates a new Belt instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Belt instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IBelt): trpc.qpay.homepage2.Belt;

                /**
                 * Encodes the specified Belt message. Does not implicitly {@link trpc.qpay.homepage2.Belt.verify|verify} messages.
                 * @param message Belt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IBelt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Belt message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Belt.verify|verify} messages.
                 * @param message Belt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IBelt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Belt message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Belt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.Belt;

                /**
                 * Decodes a Belt message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Belt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.Belt;

                /**
                 * Verifies a Belt message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Belt message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Belt
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.Belt;

                /**
                 * Creates a plain object from a Belt message. Also converts values to other types if specified.
                 * @param message Belt
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.Belt, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Belt to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Belt
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Market. */
            interface IMarket {

                /** Market id */
                id?: (number|null);

                /** Market type */
                type?: (number|null);

                /** Market icon */
                icon?: (string|null);

                /** Market range */
                range?: (trpc.qpay.homepage2.IDateRange|null);

                /** Market action */
                action?: (number|null);

                /** Market name */
                name?: (string|null);
            }

            /** Represents a Market. */
            class Market implements IMarket {

                /**
                 * Constructs a new Market.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IMarket);

                /** Market id. */
                public id: number;

                /** Market type. */
                public type: number;

                /** Market icon. */
                public icon: string;

                /** Market range. */
                public range?: (trpc.qpay.homepage2.IDateRange|null);

                /** Market action. */
                public action: number;

                /** Market name. */
                public name: string;

                /**
                 * Creates a new Market instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Market instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IMarket): trpc.qpay.homepage2.Market;

                /**
                 * Encodes the specified Market message. Does not implicitly {@link trpc.qpay.homepage2.Market.verify|verify} messages.
                 * @param message Market message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IMarket, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Market message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Market.verify|verify} messages.
                 * @param message Market message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IMarket, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Market message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Market
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.Market;

                /**
                 * Decodes a Market message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Market
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.Market;

                /**
                 * Verifies a Market message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Market message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Market
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.Market;

                /**
                 * Creates a plain object from a Market message. Also converts values to other types if specified.
                 * @param message Market
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.Market, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Market to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Market
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RedPoint. */
            interface IRedPoint {

                /** RedPoint id */
                id?: (number|null);

                /** RedPoint range */
                range?: (trpc.qpay.homepage2.IDateRange|null);

                /** RedPoint type */
                type?: (number|null);
            }

            /** Represents a RedPoint. */
            class RedPoint implements IRedPoint {

                /**
                 * Constructs a new RedPoint.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IRedPoint);

                /** RedPoint id. */
                public id: number;

                /** RedPoint range. */
                public range?: (trpc.qpay.homepage2.IDateRange|null);

                /** RedPoint type. */
                public type: number;

                /**
                 * Creates a new RedPoint instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RedPoint instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IRedPoint): trpc.qpay.homepage2.RedPoint;

                /**
                 * Encodes the specified RedPoint message. Does not implicitly {@link trpc.qpay.homepage2.RedPoint.verify|verify} messages.
                 * @param message RedPoint message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IRedPoint, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RedPoint message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.RedPoint.verify|verify} messages.
                 * @param message RedPoint message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IRedPoint, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RedPoint message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RedPoint
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.RedPoint;

                /**
                 * Decodes a RedPoint message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RedPoint
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.RedPoint;

                /**
                 * Verifies a RedPoint message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RedPoint message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RedPoint
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.RedPoint;

                /**
                 * Creates a plain object from a RedPoint message. Also converts values to other types if specified.
                 * @param message RedPoint
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.RedPoint, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RedPoint to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RedPoint
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a DateRange. */
            interface IDateRange {

                /** DateRange begin */
                begin?: (number|Long|null);

                /** DateRange end */
                end?: (number|Long|null);
            }

            /** Represents a DateRange. */
            class DateRange implements IDateRange {

                /**
                 * Constructs a new DateRange.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IDateRange);

                /** DateRange begin. */
                public begin: (number|Long);

                /** DateRange end. */
                public end: (number|Long);

                /**
                 * Creates a new DateRange instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns DateRange instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IDateRange): trpc.qpay.homepage2.DateRange;

                /**
                 * Encodes the specified DateRange message. Does not implicitly {@link trpc.qpay.homepage2.DateRange.verify|verify} messages.
                 * @param message DateRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IDateRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified DateRange message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.DateRange.verify|verify} messages.
                 * @param message DateRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IDateRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a DateRange message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns DateRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.DateRange;

                /**
                 * Decodes a DateRange message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns DateRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.DateRange;

                /**
                 * Verifies a DateRange message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a DateRange message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns DateRange
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.DateRange;

                /**
                 * Creates a plain object from a DateRange message. Also converts values to other types if specified.
                 * @param message DateRange
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.DateRange, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this DateRange to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for DateRange
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a H5. */
            interface IH5 {

                /** H5 isOpen */
                isOpen?: (boolean|null);

                /** H5 url */
                url?: (string|null);

                /** H5 skeleton */
                skeleton?: (string|null);
            }

            /** Represents a H5. */
            class H5 implements IH5 {

                /**
                 * Constructs a new H5.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IH5);

                /** H5 isOpen. */
                public isOpen: boolean;

                /** H5 url. */
                public url: string;

                /** H5 skeleton. */
                public skeleton: string;

                /**
                 * Creates a new H5 instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns H5 instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IH5): trpc.qpay.homepage2.H5;

                /**
                 * Encodes the specified H5 message. Does not implicitly {@link trpc.qpay.homepage2.H5.verify|verify} messages.
                 * @param message H5 message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IH5, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified H5 message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.H5.verify|verify} messages.
                 * @param message H5 message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IH5, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a H5 message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns H5
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.H5;

                /**
                 * Decodes a H5 message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns H5
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.H5;

                /**
                 * Verifies a H5 message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a H5 message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns H5
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.H5;

                /**
                 * Creates a plain object from a H5 message. Also converts values to other types if specified.
                 * @param message H5
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.H5, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this H5 to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for H5
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a VirtualEntity. */
            interface IVirtualEntity {

                /** VirtualEntity id */
                id?: (number|null);

                /** VirtualEntity type */
                type?: (number|null);

                /** VirtualEntity market */
                market?: (trpc.qpay.homepage2.IMarket|null);

                /** VirtualEntity redPoint */
                redPoint?: (trpc.qpay.homepage2.IRedPoint|null);
            }

            /** Represents a VirtualEntity. */
            class VirtualEntity implements IVirtualEntity {

                /**
                 * Constructs a new VirtualEntity.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IVirtualEntity);

                /** VirtualEntity id. */
                public id: number;

                /** VirtualEntity type. */
                public type: number;

                /** VirtualEntity market. */
                public market?: (trpc.qpay.homepage2.IMarket|null);

                /** VirtualEntity redPoint. */
                public redPoint?: (trpc.qpay.homepage2.IRedPoint|null);

                /**
                 * Creates a new VirtualEntity instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns VirtualEntity instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IVirtualEntity): trpc.qpay.homepage2.VirtualEntity;

                /**
                 * Encodes the specified VirtualEntity message. Does not implicitly {@link trpc.qpay.homepage2.VirtualEntity.verify|verify} messages.
                 * @param message VirtualEntity message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IVirtualEntity, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified VirtualEntity message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.VirtualEntity.verify|verify} messages.
                 * @param message VirtualEntity message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IVirtualEntity, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a VirtualEntity message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns VirtualEntity
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.VirtualEntity;

                /**
                 * Decodes a VirtualEntity message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns VirtualEntity
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.VirtualEntity;

                /**
                 * Verifies a VirtualEntity message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a VirtualEntity message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns VirtualEntity
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.VirtualEntity;

                /**
                 * Creates a plain object from a VirtualEntity message. Also converts values to other types if specified.
                 * @param message VirtualEntity
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.VirtualEntity, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this VirtualEntity to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for VirtualEntity
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Control. */
            interface IControl {

                /** Control hasTopAppSep */
                hasTopAppSep?: (boolean|null);
            }

            /** Represents a Control. */
            class Control implements IControl {

                /**
                 * Constructs a new Control.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IControl);

                /** Control hasTopAppSep. */
                public hasTopAppSep: boolean;

                /**
                 * Creates a new Control instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Control instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IControl): trpc.qpay.homepage2.Control;

                /**
                 * Encodes the specified Control message. Does not implicitly {@link trpc.qpay.homepage2.Control.verify|verify} messages.
                 * @param message Control message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IControl, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Control message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Control.verify|verify} messages.
                 * @param message Control message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IControl, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Control message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Control
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.Control;

                /**
                 * Decodes a Control message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Control
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.Control;

                /**
                 * Verifies a Control message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Control message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Control
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.Control;

                /**
                 * Creates a plain object from a Control message. Also converts values to other types if specified.
                 * @param message Control
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.Control, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Control to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Control
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetWalletSettingReq. */
            interface IGetWalletSettingReq {

                /** GetWalletSettingReq head */
                head?: (trpc.qpay.homepage2.IHead|null);
            }

            /** Represents a GetWalletSettingReq. */
            class GetWalletSettingReq implements IGetWalletSettingReq {

                /**
                 * Constructs a new GetWalletSettingReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetWalletSettingReq);

                /** GetWalletSettingReq head. */
                public head?: (trpc.qpay.homepage2.IHead|null);

                /**
                 * Creates a new GetWalletSettingReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetWalletSettingReq instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetWalletSettingReq): trpc.qpay.homepage2.GetWalletSettingReq;

                /**
                 * Encodes the specified GetWalletSettingReq message. Does not implicitly {@link trpc.qpay.homepage2.GetWalletSettingReq.verify|verify} messages.
                 * @param message GetWalletSettingReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetWalletSettingReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetWalletSettingReq message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetWalletSettingReq.verify|verify} messages.
                 * @param message GetWalletSettingReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetWalletSettingReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetWalletSettingReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetWalletSettingReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetWalletSettingReq;

                /**
                 * Decodes a GetWalletSettingReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetWalletSettingReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetWalletSettingReq;

                /**
                 * Verifies a GetWalletSettingReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetWalletSettingReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetWalletSettingReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetWalletSettingReq;

                /**
                 * Creates a plain object from a GetWalletSettingReq message. Also converts values to other types if specified.
                 * @param message GetWalletSettingReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetWalletSettingReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetWalletSettingReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetWalletSettingReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetWalletSettingRsp. */
            interface IGetWalletSettingRsp {

                /** GetWalletSettingRsp groups */
                groups?: (trpc.qpay.homepage2.ISettingGroup[]|null);
            }

            /** Represents a GetWalletSettingRsp. */
            class GetWalletSettingRsp implements IGetWalletSettingRsp {

                /**
                 * Constructs a new GetWalletSettingRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetWalletSettingRsp);

                /** GetWalletSettingRsp groups. */
                public groups: trpc.qpay.homepage2.ISettingGroup[];

                /**
                 * Creates a new GetWalletSettingRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetWalletSettingRsp instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetWalletSettingRsp): trpc.qpay.homepage2.GetWalletSettingRsp;

                /**
                 * Encodes the specified GetWalletSettingRsp message. Does not implicitly {@link trpc.qpay.homepage2.GetWalletSettingRsp.verify|verify} messages.
                 * @param message GetWalletSettingRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetWalletSettingRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetWalletSettingRsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetWalletSettingRsp.verify|verify} messages.
                 * @param message GetWalletSettingRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetWalletSettingRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetWalletSettingRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetWalletSettingRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetWalletSettingRsp;

                /**
                 * Decodes a GetWalletSettingRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetWalletSettingRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetWalletSettingRsp;

                /**
                 * Verifies a GetWalletSettingRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetWalletSettingRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetWalletSettingRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetWalletSettingRsp;

                /**
                 * Creates a plain object from a GetWalletSettingRsp message. Also converts values to other types if specified.
                 * @param message GetWalletSettingRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetWalletSettingRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetWalletSettingRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetWalletSettingRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetPaySettingReq. */
            interface IGetPaySettingReq {

                /** GetPaySettingReq head */
                head?: (trpc.qpay.homepage2.IHead|null);
            }

            /** Represents a GetPaySettingReq. */
            class GetPaySettingReq implements IGetPaySettingReq {

                /**
                 * Constructs a new GetPaySettingReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetPaySettingReq);

                /** GetPaySettingReq head. */
                public head?: (trpc.qpay.homepage2.IHead|null);

                /**
                 * Creates a new GetPaySettingReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetPaySettingReq instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetPaySettingReq): trpc.qpay.homepage2.GetPaySettingReq;

                /**
                 * Encodes the specified GetPaySettingReq message. Does not implicitly {@link trpc.qpay.homepage2.GetPaySettingReq.verify|verify} messages.
                 * @param message GetPaySettingReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetPaySettingReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetPaySettingReq message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetPaySettingReq.verify|verify} messages.
                 * @param message GetPaySettingReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetPaySettingReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetPaySettingReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetPaySettingReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetPaySettingReq;

                /**
                 * Decodes a GetPaySettingReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetPaySettingReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetPaySettingReq;

                /**
                 * Verifies a GetPaySettingReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetPaySettingReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetPaySettingReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetPaySettingReq;

                /**
                 * Creates a plain object from a GetPaySettingReq message. Also converts values to other types if specified.
                 * @param message GetPaySettingReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetPaySettingReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetPaySettingReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetPaySettingReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetPaySettingRsp. */
            interface IGetPaySettingRsp {

                /** GetPaySettingRsp groups */
                groups?: (trpc.qpay.homepage2.ISettingGroup[]|null);
            }

            /** Represents a GetPaySettingRsp. */
            class GetPaySettingRsp implements IGetPaySettingRsp {

                /**
                 * Constructs a new GetPaySettingRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetPaySettingRsp);

                /** GetPaySettingRsp groups. */
                public groups: trpc.qpay.homepage2.ISettingGroup[];

                /**
                 * Creates a new GetPaySettingRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetPaySettingRsp instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetPaySettingRsp): trpc.qpay.homepage2.GetPaySettingRsp;

                /**
                 * Encodes the specified GetPaySettingRsp message. Does not implicitly {@link trpc.qpay.homepage2.GetPaySettingRsp.verify|verify} messages.
                 * @param message GetPaySettingRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetPaySettingRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetPaySettingRsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetPaySettingRsp.verify|verify} messages.
                 * @param message GetPaySettingRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetPaySettingRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetPaySettingRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetPaySettingRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetPaySettingRsp;

                /**
                 * Decodes a GetPaySettingRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetPaySettingRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetPaySettingRsp;

                /**
                 * Verifies a GetPaySettingRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetPaySettingRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetPaySettingRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetPaySettingRsp;

                /**
                 * Creates a plain object from a GetPaySettingRsp message. Also converts values to other types if specified.
                 * @param message GetPaySettingRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetPaySettingRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetPaySettingRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetPaySettingRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetAccountReq. */
            interface IGetAccountReq {

                /** GetAccountReq head */
                head?: (trpc.qpay.homepage2.IHead|null);
            }

            /** Represents a GetAccountReq. */
            class GetAccountReq implements IGetAccountReq {

                /**
                 * Constructs a new GetAccountReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetAccountReq);

                /** GetAccountReq head. */
                public head?: (trpc.qpay.homepage2.IHead|null);

                /**
                 * Creates a new GetAccountReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetAccountReq instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetAccountReq): trpc.qpay.homepage2.GetAccountReq;

                /**
                 * Encodes the specified GetAccountReq message. Does not implicitly {@link trpc.qpay.homepage2.GetAccountReq.verify|verify} messages.
                 * @param message GetAccountReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetAccountReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetAccountReq message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetAccountReq.verify|verify} messages.
                 * @param message GetAccountReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetAccountReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetAccountReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetAccountReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetAccountReq;

                /**
                 * Decodes a GetAccountReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetAccountReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetAccountReq;

                /**
                 * Verifies a GetAccountReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetAccountReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetAccountReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetAccountReq;

                /**
                 * Creates a plain object from a GetAccountReq message. Also converts values to other types if specified.
                 * @param message GetAccountReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetAccountReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetAccountReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetAccountReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GetAccountRsp. */
            interface IGetAccountRsp {

                /** GetAccountRsp topEntry */
                topEntry?: (trpc.qpay.homepage2.IEntry[]|null);
            }

            /** Represents a GetAccountRsp. */
            class GetAccountRsp implements IGetAccountRsp {

                /**
                 * Constructs a new GetAccountRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IGetAccountRsp);

                /** GetAccountRsp topEntry. */
                public topEntry: trpc.qpay.homepage2.IEntry[];

                /**
                 * Creates a new GetAccountRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GetAccountRsp instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IGetAccountRsp): trpc.qpay.homepage2.GetAccountRsp;

                /**
                 * Encodes the specified GetAccountRsp message. Does not implicitly {@link trpc.qpay.homepage2.GetAccountRsp.verify|verify} messages.
                 * @param message GetAccountRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IGetAccountRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GetAccountRsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetAccountRsp.verify|verify} messages.
                 * @param message GetAccountRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IGetAccountRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GetAccountRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GetAccountRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.GetAccountRsp;

                /**
                 * Decodes a GetAccountRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GetAccountRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.GetAccountRsp;

                /**
                 * Verifies a GetAccountRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GetAccountRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GetAccountRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.GetAccountRsp;

                /**
                 * Creates a plain object from a GetAccountRsp message. Also converts values to other types if specified.
                 * @param message GetAccountRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.GetAccountRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GetAccountRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GetAccountRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a SettingGroup. */
            interface ISettingGroup {

                /** SettingGroup id */
                id?: (number|null);

                /** SettingGroup name */
                name?: (string|null);

                /** SettingGroup items */
                items?: (trpc.qpay.homepage2.ISettingItem[]|null);
            }

            /** Represents a SettingGroup. */
            class SettingGroup implements ISettingGroup {

                /**
                 * Constructs a new SettingGroup.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.ISettingGroup);

                /** SettingGroup id. */
                public id: number;

                /** SettingGroup name. */
                public name: string;

                /** SettingGroup items. */
                public items: trpc.qpay.homepage2.ISettingItem[];

                /**
                 * Creates a new SettingGroup instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SettingGroup instance
                 */
                public static create(properties?: trpc.qpay.homepage2.ISettingGroup): trpc.qpay.homepage2.SettingGroup;

                /**
                 * Encodes the specified SettingGroup message. Does not implicitly {@link trpc.qpay.homepage2.SettingGroup.verify|verify} messages.
                 * @param message SettingGroup message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.ISettingGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SettingGroup message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.SettingGroup.verify|verify} messages.
                 * @param message SettingGroup message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.ISettingGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SettingGroup message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SettingGroup
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.SettingGroup;

                /**
                 * Decodes a SettingGroup message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SettingGroup
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.SettingGroup;

                /**
                 * Verifies a SettingGroup message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SettingGroup message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SettingGroup
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.SettingGroup;

                /**
                 * Creates a plain object from a SettingGroup message. Also converts values to other types if specified.
                 * @param message SettingGroup
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.SettingGroup, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SettingGroup to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SettingGroup
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a SettingItem. */
            interface ISettingItem {

                /** SettingItem id */
                id?: (number|null);

                /** SettingItem name */
                name?: (string|null);

                /** SettingItem subName */
                subName?: (string|null);

                /** SettingItem icon */
                icon?: (string|null);

                /** SettingItem pv */
                pv?: (string|null);

                /** SettingItem url */
                url?: (string|null);

                /** SettingItem settingType */
                settingType?: (trpc.qpay.homepage2.SettingType|null);

                /** SettingItem redPoint */
                redPoint?: (trpc.qpay.homepage2.IRedPoint|null);
            }

            /** Represents a SettingItem. */
            class SettingItem implements ISettingItem {

                /**
                 * Constructs a new SettingItem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.ISettingItem);

                /** SettingItem id. */
                public id: number;

                /** SettingItem name. */
                public name: string;

                /** SettingItem subName. */
                public subName: string;

                /** SettingItem icon. */
                public icon: string;

                /** SettingItem pv. */
                public pv: string;

                /** SettingItem url. */
                public url: string;

                /** SettingItem settingType. */
                public settingType: trpc.qpay.homepage2.SettingType;

                /** SettingItem redPoint. */
                public redPoint?: (trpc.qpay.homepage2.IRedPoint|null);

                /**
                 * Creates a new SettingItem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SettingItem instance
                 */
                public static create(properties?: trpc.qpay.homepage2.ISettingItem): trpc.qpay.homepage2.SettingItem;

                /**
                 * Encodes the specified SettingItem message. Does not implicitly {@link trpc.qpay.homepage2.SettingItem.verify|verify} messages.
                 * @param message SettingItem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.ISettingItem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SettingItem message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.SettingItem.verify|verify} messages.
                 * @param message SettingItem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.ISettingItem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SettingItem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SettingItem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.SettingItem;

                /**
                 * Decodes a SettingItem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SettingItem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.SettingItem;

                /**
                 * Verifies a SettingItem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SettingItem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SettingItem
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.SettingItem;

                /**
                 * Creates a plain object from a SettingItem message. Also converts values to other types if specified.
                 * @param message SettingItem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.SettingItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SettingItem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SettingItem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an Entry. */
            interface IEntry {

                /** Entry id */
                id?: (number|null);

                /** Entry name */
                name?: (string|null);

                /** Entry subName */
                subName?: (string|null);

                /** Entry icon */
                icon?: (string|null);

                /** Entry pv */
                pv?: (string|null);

                /** Entry url */
                url?: (string|null);

                /** Entry redPoint */
                redPoint?: (trpc.qpay.homepage2.IRedPoint|null);
            }

            /** Represents an Entry. */
            class Entry implements IEntry {

                /**
                 * Constructs a new Entry.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IEntry);

                /** Entry id. */
                public id: number;

                /** Entry name. */
                public name: string;

                /** Entry subName. */
                public subName: string;

                /** Entry icon. */
                public icon: string;

                /** Entry pv. */
                public pv: string;

                /** Entry url. */
                public url: string;

                /** Entry redPoint. */
                public redPoint?: (trpc.qpay.homepage2.IRedPoint|null);

                /**
                 * Creates a new Entry instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Entry instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IEntry): trpc.qpay.homepage2.Entry;

                /**
                 * Encodes the specified Entry message. Does not implicitly {@link trpc.qpay.homepage2.Entry.verify|verify} messages.
                 * @param message Entry message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IEntry, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Entry message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Entry.verify|verify} messages.
                 * @param message Entry message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IEntry, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an Entry message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Entry
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.Entry;

                /**
                 * Decodes an Entry message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Entry
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.Entry;

                /**
                 * Verifies an Entry message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an Entry message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Entry
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.Entry;

                /**
                 * Creates a plain object from an Entry message. Also converts values to other types if specified.
                 * @param message Entry
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.Entry, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Entry to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Entry
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** SettingType enum. */
            enum SettingType {
                NORMAL = 0,
                POINTS = 1,
                FINGERPRINTER = 2,
                COUPON = 3,
                SMART_WATCH = 4,
                GESTURE_PASSWORD = 5,
                SUBSCRIPTION_CENTER = 6,
                TRANSACTION = 7,
                CHANGE_PASSWORD = 8,
                RETRIEVE_PASSWORD = 9,
                PAYMENT_SECURITY = 10,
                FAQ = 11,
                PERSONALIZED_H5 = 12,
                PERSONALIZED_SWITCH = 13,
                FACE_PAYMENT = 14,
                APP_MANAGE = 15
            }

            /** Properties of a RedDot. */
            interface IRedDot {

                /** RedDot id */
                id?: (number|null);

                /** RedDot appId */
                appId?: (number|null);

                /** RedDot type */
                type?: (trpc.qpay.homepage2.RedDot.Type|null);

                /** RedDot content */
                content?: (string|null);

                /** RedDot dateRange */
                dateRange?: (trpc.qpay.homepage2.IDateRange|null);
            }

            /** Represents a RedDot. */
            class RedDot implements IRedDot {

                /**
                 * Constructs a new RedDot.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.homepage2.IRedDot);

                /** RedDot id. */
                public id: number;

                /** RedDot appId. */
                public appId: number;

                /** RedDot type. */
                public type: trpc.qpay.homepage2.RedDot.Type;

                /** RedDot content. */
                public content: string;

                /** RedDot dateRange. */
                public dateRange?: (trpc.qpay.homepage2.IDateRange|null);

                /**
                 * Creates a new RedDot instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RedDot instance
                 */
                public static create(properties?: trpc.qpay.homepage2.IRedDot): trpc.qpay.homepage2.RedDot;

                /**
                 * Encodes the specified RedDot message. Does not implicitly {@link trpc.qpay.homepage2.RedDot.verify|verify} messages.
                 * @param message RedDot message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.homepage2.IRedDot, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RedDot message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.RedDot.verify|verify} messages.
                 * @param message RedDot message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.homepage2.IRedDot, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RedDot message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RedDot
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.homepage2.RedDot;

                /**
                 * Decodes a RedDot message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RedDot
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.homepage2.RedDot;

                /**
                 * Verifies a RedDot message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RedDot message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RedDot
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.homepage2.RedDot;

                /**
                 * Creates a plain object from a RedDot message. Also converts values to other types if specified.
                 * @param message RedDot
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.homepage2.RedDot, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RedDot to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RedDot
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace RedDot {

                /** Type enum. */
                enum Type {
                    NORMAL = 1,
                    TEXT = 2,
                    PICTURE = 3
                }
            }
        }

        /** Namespace gateway. */
        namespace gateway {

            /** Properties of a TransInfo. */
            interface ITransInfo {

                /** TransInfo key */
                key: string;

                /** TransInfo value */
                value: Uint8Array;
            }

            /** Represents a TransInfo. */
            class TransInfo implements ITransInfo {

                /**
                 * Constructs a new TransInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.gateway.ITransInfo);

                /** TransInfo key. */
                public key: string;

                /** TransInfo value. */
                public value: Uint8Array;

                /**
                 * Creates a new TransInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns TransInfo instance
                 */
                public static create(properties?: trpc.qpay.gateway.ITransInfo): trpc.qpay.gateway.TransInfo;

                /**
                 * Encodes the specified TransInfo message. Does not implicitly {@link trpc.qpay.gateway.TransInfo.verify|verify} messages.
                 * @param message TransInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.gateway.ITransInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified TransInfo message, length delimited. Does not implicitly {@link trpc.qpay.gateway.TransInfo.verify|verify} messages.
                 * @param message TransInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.gateway.ITransInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a TransInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns TransInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.gateway.TransInfo;

                /**
                 * Decodes a TransInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns TransInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.gateway.TransInfo;

                /**
                 * Verifies a TransInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a TransInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns TransInfo
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.gateway.TransInfo;

                /**
                 * Creates a plain object from a TransInfo message. Also converts values to other types if specified.
                 * @param message TransInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.gateway.TransInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this TransInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for TransInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ProxyReq. */
            interface IProxyReq {

                /** ProxyReq service */
                service: string;

                /** ProxyReq method */
                method: string;

                /** ProxyReq payload */
                payload?: (Uint8Array|null);

                /** ProxyReq trans */
                trans?: (trpc.qpay.gateway.ITransInfo[]|null);
            }

            /** Represents a ProxyReq. */
            class ProxyReq implements IProxyReq {

                /**
                 * Constructs a new ProxyReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.gateway.IProxyReq);

                /** ProxyReq service. */
                public service: string;

                /** ProxyReq method. */
                public method: string;

                /** ProxyReq payload. */
                public payload: Uint8Array;

                /** ProxyReq trans. */
                public trans: trpc.qpay.gateway.ITransInfo[];

                /**
                 * Creates a new ProxyReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ProxyReq instance
                 */
                public static create(properties?: trpc.qpay.gateway.IProxyReq): trpc.qpay.gateway.ProxyReq;

                /**
                 * Encodes the specified ProxyReq message. Does not implicitly {@link trpc.qpay.gateway.ProxyReq.verify|verify} messages.
                 * @param message ProxyReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.gateway.IProxyReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ProxyReq message, length delimited. Does not implicitly {@link trpc.qpay.gateway.ProxyReq.verify|verify} messages.
                 * @param message ProxyReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.gateway.IProxyReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ProxyReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ProxyReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.gateway.ProxyReq;

                /**
                 * Decodes a ProxyReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ProxyReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.gateway.ProxyReq;

                /**
                 * Verifies a ProxyReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ProxyReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ProxyReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.gateway.ProxyReq;

                /**
                 * Creates a plain object from a ProxyReq message. Also converts values to other types if specified.
                 * @param message ProxyReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.gateway.ProxyReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ProxyReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ProxyReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ProxyRsp. */
            interface IProxyRsp {

                /** ProxyRsp retcode */
                retcode?: (number|null);

                /** ProxyRsp retmsg */
                retmsg?: (string|null);

                /** ProxyRsp payload */
                payload?: (Uint8Array|null);

                /** ProxyRsp ts */
                ts?: (number|Long|null);

                /** ProxyRsp trans */
                trans?: (trpc.qpay.gateway.ITransInfo[]|null);

                /** ProxyRsp err */
                err?: (Uint8Array|null);
            }

            /** Represents a ProxyRsp. */
            class ProxyRsp implements IProxyRsp {

                /**
                 * Constructs a new ProxyRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.gateway.IProxyRsp);

                /** ProxyRsp retcode. */
                public retcode: number;

                /** ProxyRsp retmsg. */
                public retmsg: string;

                /** ProxyRsp payload. */
                public payload: Uint8Array;

                /** ProxyRsp ts. */
                public ts: (number|Long);

                /** ProxyRsp trans. */
                public trans: trpc.qpay.gateway.ITransInfo[];

                /** ProxyRsp err. */
                public err: Uint8Array;

                /**
                 * Creates a new ProxyRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ProxyRsp instance
                 */
                public static create(properties?: trpc.qpay.gateway.IProxyRsp): trpc.qpay.gateway.ProxyRsp;

                /**
                 * Encodes the specified ProxyRsp message. Does not implicitly {@link trpc.qpay.gateway.ProxyRsp.verify|verify} messages.
                 * @param message ProxyRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.gateway.IProxyRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ProxyRsp message, length delimited. Does not implicitly {@link trpc.qpay.gateway.ProxyRsp.verify|verify} messages.
                 * @param message ProxyRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.gateway.IProxyRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ProxyRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ProxyRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.gateway.ProxyRsp;

                /**
                 * Decodes a ProxyRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ProxyRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.gateway.ProxyRsp;

                /**
                 * Verifies a ProxyRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ProxyRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ProxyRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.gateway.ProxyRsp;

                /**
                 * Creates a plain object from a ProxyRsp message. Also converts values to other types if specified.
                 * @param message ProxyRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.gateway.ProxyRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ProxyRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ProxyRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ButtonInfo. */
            interface IButtonInfo {

                /** ButtonInfo text */
                text?: (string|null);

                /** ButtonInfo url */
                url?: (string|null);
            }

            /** Represents a ButtonInfo. */
            class ButtonInfo implements IButtonInfo {

                /**
                 * Constructs a new ButtonInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.gateway.IButtonInfo);

                /** ButtonInfo text. */
                public text: string;

                /** ButtonInfo url. */
                public url: string;

                /**
                 * Creates a new ButtonInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ButtonInfo instance
                 */
                public static create(properties?: trpc.qpay.gateway.IButtonInfo): trpc.qpay.gateway.ButtonInfo;

                /**
                 * Encodes the specified ButtonInfo message. Does not implicitly {@link trpc.qpay.gateway.ButtonInfo.verify|verify} messages.
                 * @param message ButtonInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.gateway.IButtonInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ButtonInfo message, length delimited. Does not implicitly {@link trpc.qpay.gateway.ButtonInfo.verify|verify} messages.
                 * @param message ButtonInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.gateway.IButtonInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ButtonInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ButtonInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.gateway.ButtonInfo;

                /**
                 * Decodes a ButtonInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ButtonInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.gateway.ButtonInfo;

                /**
                 * Verifies a ButtonInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ButtonInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ButtonInfo
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.gateway.ButtonInfo;

                /**
                 * Creates a plain object from a ButtonInfo message. Also converts values to other types if specified.
                 * @param message ButtonInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.gateway.ButtonInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ButtonInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ButtonInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** ErrStyle enum. */
            enum ErrStyle {
                ERR_STYLE_DEFAULT = 0,
                ERR_STYLE_TOAST = 1,
                ERR_STYLE_ALERT = 2,
                ERR_STYLE_HALF = 3,
                ERR_STYLE_DIRECT = 4
            }

            /** ButtonStyle enum. */
            enum ButtonStyle {
                BUTTON_STYLE_NONE = 0,
                BUTTON_STYLE_SINGLE = 1,
                BUTTON_STYLE_DOUBLE_LEFT_JUMP = 2,
                BUTTON_STYLE_DOUBLE_RIGHT_JUMP = 3,
                BUTTON_STYLE_DOUBLE_BOTH_JUMP = 4
            }

            /** TLSCode enum. */
            enum TLSCode {
                TLS_CODE_DEFAULT = 0,
                TLS_CODE_RENEGOTIATE = 2
            }

            /** Properties of an ErrDetail. */
            interface IErrDetail {

                /** ErrDetail retmsg */
                retmsg?: (string|null);

                /** ErrDetail errStyle */
                errStyle?: (trpc.qpay.gateway.ErrStyle|null);

                /** ErrDetail buttonStyle */
                buttonStyle?: (trpc.qpay.gateway.ButtonStyle|null);

                /** ErrDetail buttons */
                buttons?: (trpc.qpay.gateway.IButtonInfo[]|null);

                /** ErrDetail title */
                title?: (string|null);
            }

            /** Represents an ErrDetail. */
            class ErrDetail implements IErrDetail {

                /**
                 * Constructs a new ErrDetail.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.gateway.IErrDetail);

                /** ErrDetail retmsg. */
                public retmsg: string;

                /** ErrDetail errStyle. */
                public errStyle: trpc.qpay.gateway.ErrStyle;

                /** ErrDetail buttonStyle. */
                public buttonStyle: trpc.qpay.gateway.ButtonStyle;

                /** ErrDetail buttons. */
                public buttons: trpc.qpay.gateway.IButtonInfo[];

                /** ErrDetail title. */
                public title: string;

                /**
                 * Creates a new ErrDetail instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ErrDetail instance
                 */
                public static create(properties?: trpc.qpay.gateway.IErrDetail): trpc.qpay.gateway.ErrDetail;

                /**
                 * Encodes the specified ErrDetail message. Does not implicitly {@link trpc.qpay.gateway.ErrDetail.verify|verify} messages.
                 * @param message ErrDetail message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.gateway.IErrDetail, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ErrDetail message, length delimited. Does not implicitly {@link trpc.qpay.gateway.ErrDetail.verify|verify} messages.
                 * @param message ErrDetail message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.gateway.IErrDetail, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an ErrDetail message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ErrDetail
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.gateway.ErrDetail;

                /**
                 * Decodes an ErrDetail message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ErrDetail
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.gateway.ErrDetail;

                /**
                 * Verifies an ErrDetail message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an ErrDetail message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ErrDetail
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.gateway.ErrDetail;

                /**
                 * Creates a plain object from an ErrDetail message. Also converts values to other types if specified.
                 * @param message ErrDetail
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.gateway.ErrDetail, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ErrDetail to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ErrDetail
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an OriginCgiReq. */
            interface IOriginCgiReq {

                /** OriginCgiReq data */
                data?: (Uint8Array|null);
            }

            /** Represents an OriginCgiReq. */
            class OriginCgiReq implements IOriginCgiReq {

                /**
                 * Constructs a new OriginCgiReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.gateway.IOriginCgiReq);

                /** OriginCgiReq data. */
                public data: Uint8Array;

                /**
                 * Creates a new OriginCgiReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns OriginCgiReq instance
                 */
                public static create(properties?: trpc.qpay.gateway.IOriginCgiReq): trpc.qpay.gateway.OriginCgiReq;

                /**
                 * Encodes the specified OriginCgiReq message. Does not implicitly {@link trpc.qpay.gateway.OriginCgiReq.verify|verify} messages.
                 * @param message OriginCgiReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.gateway.IOriginCgiReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified OriginCgiReq message, length delimited. Does not implicitly {@link trpc.qpay.gateway.OriginCgiReq.verify|verify} messages.
                 * @param message OriginCgiReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.gateway.IOriginCgiReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an OriginCgiReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns OriginCgiReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.gateway.OriginCgiReq;

                /**
                 * Decodes an OriginCgiReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns OriginCgiReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.gateway.OriginCgiReq;

                /**
                 * Verifies an OriginCgiReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an OriginCgiReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns OriginCgiReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.gateway.OriginCgiReq;

                /**
                 * Creates a plain object from an OriginCgiReq message. Also converts values to other types if specified.
                 * @param message OriginCgiReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.gateway.OriginCgiReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this OriginCgiReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for OriginCgiReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an OriginCgiRsp. */
            interface IOriginCgiRsp {

                /** OriginCgiRsp data */
                data?: (Uint8Array|null);
            }

            /** Represents an OriginCgiRsp. */
            class OriginCgiRsp implements IOriginCgiRsp {

                /**
                 * Constructs a new OriginCgiRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qpay.gateway.IOriginCgiRsp);

                /** OriginCgiRsp data. */
                public data: Uint8Array;

                /**
                 * Creates a new OriginCgiRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns OriginCgiRsp instance
                 */
                public static create(properties?: trpc.qpay.gateway.IOriginCgiRsp): trpc.qpay.gateway.OriginCgiRsp;

                /**
                 * Encodes the specified OriginCgiRsp message. Does not implicitly {@link trpc.qpay.gateway.OriginCgiRsp.verify|verify} messages.
                 * @param message OriginCgiRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qpay.gateway.IOriginCgiRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified OriginCgiRsp message, length delimited. Does not implicitly {@link trpc.qpay.gateway.OriginCgiRsp.verify|verify} messages.
                 * @param message OriginCgiRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qpay.gateway.IOriginCgiRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an OriginCgiRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns OriginCgiRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qpay.gateway.OriginCgiRsp;

                /**
                 * Decodes an OriginCgiRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns OriginCgiRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qpay.gateway.OriginCgiRsp;

                /**
                 * Verifies an OriginCgiRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an OriginCgiRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns OriginCgiRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qpay.gateway.OriginCgiRsp;

                /**
                 * Creates a plain object from an OriginCgiRsp message. Also converts values to other types if specified.
                 * @param message OriginCgiRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qpay.gateway.OriginCgiRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this OriginCgiRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for OriginCgiRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }
    }
}
