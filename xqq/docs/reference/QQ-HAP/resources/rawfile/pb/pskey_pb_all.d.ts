import * as $protobuf from "@ohos/protobufjs";
import Long = require("long");
/** Represents a PtLoginService */
export class PtLoginService extends $protobuf.rpc.Service {

    /**
     * Constructs a new PtLoginService service.
     * @param rpcImpl RPC implementation
     * @param [requestDelimited=false] Whether requests are length-delimited
     * @param [responseDelimited=false] Whether responses are length-delimited
     */
    constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

    /**
     * Creates new PtLoginService service using the specified rpc implementation.
     * @param rpcImpl RPC implementation
     * @param [requestDelimited=false] Whether requests are length-delimited
     * @param [responseDelimited=false] Whether responses are length-delimited
     * @returns RPC service. Useful where requests and/or responses are streamed.
     */
    public static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): PtLoginService;

    /**
     * Calls GetWebKeyBatch.
     * @param request GetWebKeyReq message or plain object
     * @param callback Node-style callback called with the error, if any, and GetWebKeyRsp
     */
    public getWebKeyBatch(request: IGetWebKeyReq, callback: PtLoginService.GetWebKeyBatchCallback): void;

    /**
     * Calls GetWebKeyBatch.
     * @param request GetWebKeyReq message or plain object
     * @returns Promise
     */
    public getWebKeyBatch(request: IGetWebKeyReq): Promise<GetWebKeyRsp>;
}

export namespace PtLoginService {

    /**
     * Callback as used by {@link PtLoginService#getWebKeyBatch}.
     * @param error Error, if any
     * @param [response] GetWebKeyRsp
     */
    type GetWebKeyBatchCallback = (error: (Error|null), response?: GetWebKeyRsp) => void;
}

/** Properties of a GetWebKeyReq. */
export interface IGetWebKeyReq {

    /** GetWebKeyReq domains */
    domains?: (string[]|null);

    /** GetWebKeyReq flag */
    flag?: (number|null);
}

/** Represents a GetWebKeyReq. */
export class GetWebKeyReq implements IGetWebKeyReq {

    /**
     * Constructs a new GetWebKeyReq.
     * @param [properties] Properties to set
     */
    constructor(properties?: IGetWebKeyReq);

    /** GetWebKeyReq domains. */
    public domains: string[];

    /** GetWebKeyReq flag. */
    public flag: number;

    /**
     * Creates a new GetWebKeyReq instance using the specified properties.
     * @param [properties] Properties to set
     * @returns GetWebKeyReq instance
     */
    public static create(properties?: IGetWebKeyReq): GetWebKeyReq;

    /**
     * Encodes the specified GetWebKeyReq message. Does not implicitly {@link GetWebKeyReq.verify|verify} messages.
     * @param message GetWebKeyReq message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IGetWebKeyReq, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified GetWebKeyReq message, length delimited. Does not implicitly {@link GetWebKeyReq.verify|verify} messages.
     * @param message GetWebKeyReq message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IGetWebKeyReq, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a GetWebKeyReq message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns GetWebKeyReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): GetWebKeyReq;

    /**
     * Decodes a GetWebKeyReq message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns GetWebKeyReq
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): GetWebKeyReq;

    /**
     * Verifies a GetWebKeyReq message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a GetWebKeyReq message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns GetWebKeyReq
     */
    public static fromObject(object: { [k: string]: any }): GetWebKeyReq;

    /**
     * Creates a plain object from a GetWebKeyReq message. Also converts values to other types if specified.
     * @param message GetWebKeyReq
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: GetWebKeyReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this GetWebKeyReq to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the default type url for GetWebKeyReq
     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns The default type url
     */
    public static getTypeUrl(typeUrlPrefix?: string): string;
}

/** Properties of a KeyInfo. */
export interface IKeyInfo {

    /** KeyInfo key */
    key?: (string|null);

    /** KeyInfo expireTime */
    expireTime?: (number|Long|null);

    /** KeyInfo nextRefreshTime */
    nextRefreshTime?: (number|Long|null);
}

/** Represents a KeyInfo. */
export class KeyInfo implements IKeyInfo {

    /**
     * Constructs a new KeyInfo.
     * @param [properties] Properties to set
     */
    constructor(properties?: IKeyInfo);

    /** KeyInfo key. */
    public key: string;

    /** KeyInfo expireTime. */
    public expireTime: (number|Long);

    /** KeyInfo nextRefreshTime. */
    public nextRefreshTime: (number|Long);

    /**
     * Creates a new KeyInfo instance using the specified properties.
     * @param [properties] Properties to set
     * @returns KeyInfo instance
     */
    public static create(properties?: IKeyInfo): KeyInfo;

    /**
     * Encodes the specified KeyInfo message. Does not implicitly {@link KeyInfo.verify|verify} messages.
     * @param message KeyInfo message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IKeyInfo, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified KeyInfo message, length delimited. Does not implicitly {@link KeyInfo.verify|verify} messages.
     * @param message KeyInfo message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IKeyInfo, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a KeyInfo message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns KeyInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): KeyInfo;

    /**
     * Decodes a KeyInfo message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns KeyInfo
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): KeyInfo;

    /**
     * Verifies a KeyInfo message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a KeyInfo message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns KeyInfo
     */
    public static fromObject(object: { [k: string]: any }): KeyInfo;

    /**
     * Creates a plain object from a KeyInfo message. Also converts values to other types if specified.
     * @param message KeyInfo
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: KeyInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this KeyInfo to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the default type url for KeyInfo
     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns The default type url
     */
    public static getTypeUrl(typeUrlPrefix?: string): string;
}

/** Properties of a WebKey. */
export interface IWebKey {

    /** WebKey domain */
    domain?: (string|null);

    /** WebKey key */
    key?: (string|null);

    /** WebKey keyExpire */
    keyExpire?: (number|Long|null);

    /** WebKey uskey */
    uskey?: (string|null);

    /** WebKey uskeyExpire */
    uskeyExpire?: (number|Long|null);

    /** WebKey pt4token */
    pt4token?: (IKeyInfo|null);
}

/** Represents a WebKey. */
export class WebKey implements IWebKey {

    /**
     * Constructs a new WebKey.
     * @param [properties] Properties to set
     */
    constructor(properties?: IWebKey);

    /** WebKey domain. */
    public domain: string;

    /** WebKey key. */
    public key: string;

    /** WebKey keyExpire. */
    public keyExpire: (number|Long);

    /** WebKey uskey. */
    public uskey: string;

    /** WebKey uskeyExpire. */
    public uskeyExpire: (number|Long);

    /** WebKey pt4token. */
    public pt4token?: (IKeyInfo|null);

    /**
     * Creates a new WebKey instance using the specified properties.
     * @param [properties] Properties to set
     * @returns WebKey instance
     */
    public static create(properties?: IWebKey): WebKey;

    /**
     * Encodes the specified WebKey message. Does not implicitly {@link WebKey.verify|verify} messages.
     * @param message WebKey message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IWebKey, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified WebKey message, length delimited. Does not implicitly {@link WebKey.verify|verify} messages.
     * @param message WebKey message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IWebKey, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a WebKey message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns WebKey
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): WebKey;

    /**
     * Decodes a WebKey message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns WebKey
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): WebKey;

    /**
     * Verifies a WebKey message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a WebKey message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns WebKey
     */
    public static fromObject(object: { [k: string]: any }): WebKey;

    /**
     * Creates a plain object from a WebKey message. Also converts values to other types if specified.
     * @param message WebKey
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: WebKey, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this WebKey to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the default type url for WebKey
     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns The default type url
     */
    public static getTypeUrl(typeUrlPrefix?: string): string;
}

/** Properties of a GetWebKeyRsp. */
export interface IGetWebKeyRsp {

    /** GetWebKeyRsp webKeys */
    webKeys?: (IWebKey[]|null);
}

/** Represents a GetWebKeyRsp. */
export class GetWebKeyRsp implements IGetWebKeyRsp {

    /**
     * Constructs a new GetWebKeyRsp.
     * @param [properties] Properties to set
     */
    constructor(properties?: IGetWebKeyRsp);

    /** GetWebKeyRsp webKeys. */
    public webKeys: IWebKey[];

    /**
     * Creates a new GetWebKeyRsp instance using the specified properties.
     * @param [properties] Properties to set
     * @returns GetWebKeyRsp instance
     */
    public static create(properties?: IGetWebKeyRsp): GetWebKeyRsp;

    /**
     * Encodes the specified GetWebKeyRsp message. Does not implicitly {@link GetWebKeyRsp.verify|verify} messages.
     * @param message GetWebKeyRsp message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encode(message: IGetWebKeyRsp, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Encodes the specified GetWebKeyRsp message, length delimited. Does not implicitly {@link GetWebKeyRsp.verify|verify} messages.
     * @param message GetWebKeyRsp message or plain object to encode
     * @param [writer] Writer to encode to
     * @returns Writer
     */
    public static encodeDelimited(message: IGetWebKeyRsp, writer?: $protobuf.Writer): $protobuf.Writer;

    /**
     * Decodes a GetWebKeyRsp message from the specified reader or buffer.
     * @param reader Reader or buffer to decode from
     * @param [length] Message length if known beforehand
     * @returns GetWebKeyRsp
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): GetWebKeyRsp;

    /**
     * Decodes a GetWebKeyRsp message from the specified reader or buffer, length delimited.
     * @param reader Reader or buffer to decode from
     * @returns GetWebKeyRsp
     * @throws {Error} If the payload is not a reader or valid buffer
     * @throws {$protobuf.util.ProtocolError} If required fields are missing
     */
    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): GetWebKeyRsp;

    /**
     * Verifies a GetWebKeyRsp message.
     * @param message Plain object to verify
     * @returns `null` if valid, otherwise the reason why it is not
     */
    public static verify(message: { [k: string]: any }): (string|null);

    /**
     * Creates a GetWebKeyRsp message from a plain object. Also converts values to their respective internal types.
     * @param object Plain object
     * @returns GetWebKeyRsp
     */
    public static fromObject(object: { [k: string]: any }): GetWebKeyRsp;

    /**
     * Creates a plain object from a GetWebKeyRsp message. Also converts values to other types if specified.
     * @param message GetWebKeyRsp
     * @param [options] Conversion options
     * @returns Plain object
     */
    public static toObject(message: GetWebKeyRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

    /**
     * Converts this GetWebKeyRsp to JSON.
     * @returns JSON object
     */
    public toJSON(): { [k: string]: any };

    /**
     * Gets the default type url for GetWebKeyRsp
     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
     * @returns The default type url
     */
    public static getTypeUrl(typeUrlPrefix?: string): string;
}

/** Namespace google. */
export namespace google {

    /** Namespace protobuf. */
    namespace protobuf {

        /** Properties of an Empty. */
        interface IEmpty {
        }

        /** Represents an Empty. */
        class Empty implements IEmpty {

            /**
             * Constructs a new Empty.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IEmpty);

            /**
             * Creates a new Empty instance using the specified properties.
             * @param [properties] Properties to set
             * @returns Empty instance
             */
            public static create(properties?: google.protobuf.IEmpty): google.protobuf.Empty;

            /**
             * Encodes the specified Empty message. Does not implicitly {@link google.protobuf.Empty.verify|verify} messages.
             * @param message Empty message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IEmpty, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified Empty message, length delimited. Does not implicitly {@link google.protobuf.Empty.verify|verify} messages.
             * @param message Empty message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IEmpty, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an Empty message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns Empty
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.Empty;

            /**
             * Decodes an Empty message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns Empty
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.Empty;

            /**
             * Verifies an Empty message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an Empty message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns Empty
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.Empty;

            /**
             * Creates a plain object from an Empty message. Also converts values to other types if specified.
             * @param message Empty
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.Empty, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this Empty to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for Empty
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }
}
