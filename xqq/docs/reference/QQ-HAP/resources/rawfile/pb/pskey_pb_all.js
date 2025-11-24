/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
(function(global, factory) { /* global define, require, module */

    /* AMD */ if (typeof define === 'function' && define.amd)
        define(["@ohos/protobufjs"], factory);

    /* CommonJS */ else if (typeof require === 'function' && typeof module === 'object' && module && module.exports)
        module.exports = factory(require("@ohos/protobufjs"));

})(this, function($protobuf) {
    "use strict";

    // Common aliases
    var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
    
    // Exported root namespace
    var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});
    
    $root.PtLoginService = (function() {
    
        /**
         * Constructs a new PtLoginService service.
         * @exports PtLoginService
         * @classdesc Represents a PtLoginService
         * @extends $protobuf.rpc.Service
         * @constructor
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         */
        function PtLoginService(rpcImpl, requestDelimited, responseDelimited) {
            $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
        }
    
        (PtLoginService.prototype = Object.create($protobuf.rpc.Service.prototype)).constructor = PtLoginService;
    
        /**
         * Creates new PtLoginService service using the specified rpc implementation.
         * @function create
         * @memberof PtLoginService
         * @static
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         * @returns {PtLoginService} RPC service. Useful where requests and/or responses are streamed.
         */
        PtLoginService.create = function create(rpcImpl, requestDelimited, responseDelimited) {
            return new this(rpcImpl, requestDelimited, responseDelimited);
        };
    
        /**
         * Callback as used by {@link PtLoginService#getWebKeyBatch}.
         * @memberof PtLoginService
         * @typedef GetWebKeyBatchCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {GetWebKeyRsp} [response] GetWebKeyRsp
         */
    
        /**
         * Calls GetWebKeyBatch.
         * @function getWebKeyBatch
         * @memberof PtLoginService
         * @instance
         * @param {IGetWebKeyReq} request GetWebKeyReq message or plain object
         * @param {PtLoginService.GetWebKeyBatchCallback} callback Node-style callback called with the error, if any, and GetWebKeyRsp
         * @returns {undefined}
         * @variation 1
         */
        Object.defineProperty(PtLoginService.prototype.getWebKeyBatch = function getWebKeyBatch(request, callback) {
            return this.rpcCall(getWebKeyBatch, $root.GetWebKeyReq, $root.GetWebKeyRsp, request, callback);
        }, "name", { value: "GetWebKeyBatch" });
    
        /**
         * Calls GetWebKeyBatch.
         * @function getWebKeyBatch
         * @memberof PtLoginService
         * @instance
         * @param {IGetWebKeyReq} request GetWebKeyReq message or plain object
         * @returns {Promise<GetWebKeyRsp>} Promise
         * @variation 2
         */
    
        return PtLoginService;
    })();
    
    $root.GetWebKeyReq = (function() {
    
        /**
         * Properties of a GetWebKeyReq.
         * @exports IGetWebKeyReq
         * @interface IGetWebKeyReq
         * @property {Array.<string>|null} [domains] GetWebKeyReq domains
         * @property {number|null} [flag] GetWebKeyReq flag
         */
    
        /**
         * Constructs a new GetWebKeyReq.
         * @exports GetWebKeyReq
         * @classdesc Represents a GetWebKeyReq.
         * @implements IGetWebKeyReq
         * @constructor
         * @param {IGetWebKeyReq=} [properties] Properties to set
         */
        function GetWebKeyReq(properties) {
            this.domains = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }
    
        /**
         * GetWebKeyReq domains.
         * @member {Array.<string>} domains
         * @memberof GetWebKeyReq
         * @instance
         */
        GetWebKeyReq.prototype.domains = $util.emptyArray;
    
        /**
         * GetWebKeyReq flag.
         * @member {number} flag
         * @memberof GetWebKeyReq
         * @instance
         */
        GetWebKeyReq.prototype.flag = 0;
    
        /**
         * Creates a new GetWebKeyReq instance using the specified properties.
         * @function create
         * @memberof GetWebKeyReq
         * @static
         * @param {IGetWebKeyReq=} [properties] Properties to set
         * @returns {GetWebKeyReq} GetWebKeyReq instance
         */
        GetWebKeyReq.create = function create(properties) {
            return new GetWebKeyReq(properties);
        };
    
        /**
         * Encodes the specified GetWebKeyReq message. Does not implicitly {@link GetWebKeyReq.verify|verify} messages.
         * @function encode
         * @memberof GetWebKeyReq
         * @static
         * @param {IGetWebKeyReq} message GetWebKeyReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetWebKeyReq.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.domains != null && message.domains.length)
                for (var i = 0; i < message.domains.length; ++i)
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.domains[i]);
            if (message.flag != null && Object.hasOwnProperty.call(message, "flag"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.flag);
            return writer;
        };
    
        /**
         * Encodes the specified GetWebKeyReq message, length delimited. Does not implicitly {@link GetWebKeyReq.verify|verify} messages.
         * @function encodeDelimited
         * @memberof GetWebKeyReq
         * @static
         * @param {IGetWebKeyReq} message GetWebKeyReq message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetWebKeyReq.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };
    
        /**
         * Decodes a GetWebKeyReq message from the specified reader or buffer.
         * @function decode
         * @memberof GetWebKeyReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {GetWebKeyReq} GetWebKeyReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetWebKeyReq.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.GetWebKeyReq();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.domains && message.domains.length))
                            message.domains = [];
                        message.domains.push(reader.string());
                        break;
                    }
                case 2: {
                        message.flag = reader.uint32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };
    
        /**
         * Decodes a GetWebKeyReq message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof GetWebKeyReq
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {GetWebKeyReq} GetWebKeyReq
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetWebKeyReq.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };
    
        /**
         * Verifies a GetWebKeyReq message.
         * @function verify
         * @memberof GetWebKeyReq
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetWebKeyReq.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.domains != null && message.hasOwnProperty("domains")) {
                if (!Array.isArray(message.domains))
                    return "domains: array expected";
                for (var i = 0; i < message.domains.length; ++i)
                    if (!$util.isString(message.domains[i]))
                        return "domains: string[] expected";
            }
            if (message.flag != null && message.hasOwnProperty("flag"))
                if (!$util.isInteger(message.flag))
                    return "flag: integer expected";
            return null;
        };
    
        /**
         * Creates a GetWebKeyReq message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof GetWebKeyReq
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {GetWebKeyReq} GetWebKeyReq
         */
        GetWebKeyReq.fromObject = function fromObject(object) {
            if (object instanceof $root.GetWebKeyReq)
                return object;
            var message = new $root.GetWebKeyReq();
            if (object.domains) {
                if (!Array.isArray(object.domains))
                    throw TypeError(".GetWebKeyReq.domains: array expected");
                message.domains = [];
                for (var i = 0; i < object.domains.length; ++i)
                    message.domains[i] = String(object.domains[i]);
            }
            if (object.flag != null)
                message.flag = object.flag >>> 0;
            return message;
        };
    
        /**
         * Creates a plain object from a GetWebKeyReq message. Also converts values to other types if specified.
         * @function toObject
         * @memberof GetWebKeyReq
         * @static
         * @param {GetWebKeyReq} message GetWebKeyReq
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetWebKeyReq.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.domains = [];
            if (options.defaults)
                object.flag = 0;
            if (message.domains && message.domains.length) {
                object.domains = [];
                for (var j = 0; j < message.domains.length; ++j)
                    object.domains[j] = message.domains[j];
            }
            if (message.flag != null && message.hasOwnProperty("flag"))
                object.flag = message.flag;
            return object;
        };
    
        /**
         * Converts this GetWebKeyReq to JSON.
         * @function toJSON
         * @memberof GetWebKeyReq
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetWebKeyReq.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };
    
        /**
         * Gets the default type url for GetWebKeyReq
         * @function getTypeUrl
         * @memberof GetWebKeyReq
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetWebKeyReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/GetWebKeyReq";
        };
    
        return GetWebKeyReq;
    })();
    
    $root.KeyInfo = (function() {
    
        /**
         * Properties of a KeyInfo.
         * @exports IKeyInfo
         * @interface IKeyInfo
         * @property {string|null} [key] KeyInfo key
         * @property {number|Long|null} [expireTime] KeyInfo expireTime
         * @property {number|Long|null} [nextRefreshTime] KeyInfo nextRefreshTime
         */
    
        /**
         * Constructs a new KeyInfo.
         * @exports KeyInfo
         * @classdesc Represents a KeyInfo.
         * @implements IKeyInfo
         * @constructor
         * @param {IKeyInfo=} [properties] Properties to set
         */
        function KeyInfo(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }
    
        /**
         * KeyInfo key.
         * @member {string} key
         * @memberof KeyInfo
         * @instance
         */
        KeyInfo.prototype.key = "";
    
        /**
         * KeyInfo expireTime.
         * @member {number|Long} expireTime
         * @memberof KeyInfo
         * @instance
         */
        KeyInfo.prototype.expireTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
        /**
         * KeyInfo nextRefreshTime.
         * @member {number|Long} nextRefreshTime
         * @memberof KeyInfo
         * @instance
         */
        KeyInfo.prototype.nextRefreshTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
        /**
         * Creates a new KeyInfo instance using the specified properties.
         * @function create
         * @memberof KeyInfo
         * @static
         * @param {IKeyInfo=} [properties] Properties to set
         * @returns {KeyInfo} KeyInfo instance
         */
        KeyInfo.create = function create(properties) {
            return new KeyInfo(properties);
        };
    
        /**
         * Encodes the specified KeyInfo message. Does not implicitly {@link KeyInfo.verify|verify} messages.
         * @function encode
         * @memberof KeyInfo
         * @static
         * @param {IKeyInfo} message KeyInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        KeyInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.key != null && Object.hasOwnProperty.call(message, "key"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.key);
            if (message.expireTime != null && Object.hasOwnProperty.call(message, "expireTime"))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.expireTime);
            if (message.nextRefreshTime != null && Object.hasOwnProperty.call(message, "nextRefreshTime"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.nextRefreshTime);
            return writer;
        };
    
        /**
         * Encodes the specified KeyInfo message, length delimited. Does not implicitly {@link KeyInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof KeyInfo
         * @static
         * @param {IKeyInfo} message KeyInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        KeyInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };
    
        /**
         * Decodes a KeyInfo message from the specified reader or buffer.
         * @function decode
         * @memberof KeyInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {KeyInfo} KeyInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        KeyInfo.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.KeyInfo();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1: {
                        message.key = reader.string();
                        break;
                    }
                case 2: {
                        message.expireTime = reader.int64();
                        break;
                    }
                case 3: {
                        message.nextRefreshTime = reader.int64();
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };
    
        /**
         * Decodes a KeyInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof KeyInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {KeyInfo} KeyInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        KeyInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };
    
        /**
         * Verifies a KeyInfo message.
         * @function verify
         * @memberof KeyInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        KeyInfo.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.key != null && message.hasOwnProperty("key"))
                if (!$util.isString(message.key))
                    return "key: string expected";
            if (message.expireTime != null && message.hasOwnProperty("expireTime"))
                if (!$util.isInteger(message.expireTime) && !(message.expireTime && $util.isInteger(message.expireTime.low) && $util.isInteger(message.expireTime.high)))
                    return "expireTime: integer|Long expected";
            if (message.nextRefreshTime != null && message.hasOwnProperty("nextRefreshTime"))
                if (!$util.isInteger(message.nextRefreshTime) && !(message.nextRefreshTime && $util.isInteger(message.nextRefreshTime.low) && $util.isInteger(message.nextRefreshTime.high)))
                    return "nextRefreshTime: integer|Long expected";
            return null;
        };
    
        /**
         * Creates a KeyInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof KeyInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {KeyInfo} KeyInfo
         */
        KeyInfo.fromObject = function fromObject(object) {
            if (object instanceof $root.KeyInfo)
                return object;
            var message = new $root.KeyInfo();
            if (object.key != null)
                message.key = String(object.key);
            if (object.expireTime != null)
                if ($util.Long)
                    (message.expireTime = $util.Long.fromValue(object.expireTime)).unsigned = false;
                else if (typeof object.expireTime === "string")
                    message.expireTime = parseInt(object.expireTime, 10);
                else if (typeof object.expireTime === "number")
                    message.expireTime = object.expireTime;
                else if (typeof object.expireTime === "object")
                    message.expireTime = new $util.LongBits(object.expireTime.low >>> 0, object.expireTime.high >>> 0).toNumber();
            if (object.nextRefreshTime != null)
                if ($util.Long)
                    (message.nextRefreshTime = $util.Long.fromValue(object.nextRefreshTime)).unsigned = false;
                else if (typeof object.nextRefreshTime === "string")
                    message.nextRefreshTime = parseInt(object.nextRefreshTime, 10);
                else if (typeof object.nextRefreshTime === "number")
                    message.nextRefreshTime = object.nextRefreshTime;
                else if (typeof object.nextRefreshTime === "object")
                    message.nextRefreshTime = new $util.LongBits(object.nextRefreshTime.low >>> 0, object.nextRefreshTime.high >>> 0).toNumber();
            return message;
        };
    
        /**
         * Creates a plain object from a KeyInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof KeyInfo
         * @static
         * @param {KeyInfo} message KeyInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        KeyInfo.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.key = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.expireTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.expireTime = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.nextRefreshTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.nextRefreshTime = options.longs === String ? "0" : 0;
            }
            if (message.key != null && message.hasOwnProperty("key"))
                object.key = message.key;
            if (message.expireTime != null && message.hasOwnProperty("expireTime"))
                if (typeof message.expireTime === "number")
                    object.expireTime = options.longs === String ? String(message.expireTime) : message.expireTime;
                else
                    object.expireTime = options.longs === String ? $util.Long.prototype.toString.call(message.expireTime) : options.longs === Number ? new $util.LongBits(message.expireTime.low >>> 0, message.expireTime.high >>> 0).toNumber() : message.expireTime;
            if (message.nextRefreshTime != null && message.hasOwnProperty("nextRefreshTime"))
                if (typeof message.nextRefreshTime === "number")
                    object.nextRefreshTime = options.longs === String ? String(message.nextRefreshTime) : message.nextRefreshTime;
                else
                    object.nextRefreshTime = options.longs === String ? $util.Long.prototype.toString.call(message.nextRefreshTime) : options.longs === Number ? new $util.LongBits(message.nextRefreshTime.low >>> 0, message.nextRefreshTime.high >>> 0).toNumber() : message.nextRefreshTime;
            return object;
        };
    
        /**
         * Converts this KeyInfo to JSON.
         * @function toJSON
         * @memberof KeyInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        KeyInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };
    
        /**
         * Gets the default type url for KeyInfo
         * @function getTypeUrl
         * @memberof KeyInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        KeyInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/KeyInfo";
        };
    
        return KeyInfo;
    })();
    
    $root.WebKey = (function() {
    
        /**
         * Properties of a WebKey.
         * @exports IWebKey
         * @interface IWebKey
         * @property {string|null} [domain] WebKey domain
         * @property {string|null} [key] WebKey key
         * @property {number|Long|null} [keyExpire] WebKey keyExpire
         * @property {string|null} [uskey] WebKey uskey
         * @property {number|Long|null} [uskeyExpire] WebKey uskeyExpire
         * @property {IKeyInfo|null} [pt4token] WebKey pt4token
         */
    
        /**
         * Constructs a new WebKey.
         * @exports WebKey
         * @classdesc Represents a WebKey.
         * @implements IWebKey
         * @constructor
         * @param {IWebKey=} [properties] Properties to set
         */
        function WebKey(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }
    
        /**
         * WebKey domain.
         * @member {string} domain
         * @memberof WebKey
         * @instance
         */
        WebKey.prototype.domain = "";
    
        /**
         * WebKey key.
         * @member {string} key
         * @memberof WebKey
         * @instance
         */
        WebKey.prototype.key = "";
    
        /**
         * WebKey keyExpire.
         * @member {number|Long} keyExpire
         * @memberof WebKey
         * @instance
         */
        WebKey.prototype.keyExpire = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
        /**
         * WebKey uskey.
         * @member {string} uskey
         * @memberof WebKey
         * @instance
         */
        WebKey.prototype.uskey = "";
    
        /**
         * WebKey uskeyExpire.
         * @member {number|Long} uskeyExpire
         * @memberof WebKey
         * @instance
         */
        WebKey.prototype.uskeyExpire = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
        /**
         * WebKey pt4token.
         * @member {IKeyInfo|null|undefined} pt4token
         * @memberof WebKey
         * @instance
         */
        WebKey.prototype.pt4token = null;
    
        /**
         * Creates a new WebKey instance using the specified properties.
         * @function create
         * @memberof WebKey
         * @static
         * @param {IWebKey=} [properties] Properties to set
         * @returns {WebKey} WebKey instance
         */
        WebKey.create = function create(properties) {
            return new WebKey(properties);
        };
    
        /**
         * Encodes the specified WebKey message. Does not implicitly {@link WebKey.verify|verify} messages.
         * @function encode
         * @memberof WebKey
         * @static
         * @param {IWebKey} message WebKey message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WebKey.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.domain != null && Object.hasOwnProperty.call(message, "domain"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.domain);
            if (message.key != null && Object.hasOwnProperty.call(message, "key"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.key);
            if (message.keyExpire != null && Object.hasOwnProperty.call(message, "keyExpire"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.keyExpire);
            if (message.uskey != null && Object.hasOwnProperty.call(message, "uskey"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.uskey);
            if (message.uskeyExpire != null && Object.hasOwnProperty.call(message, "uskeyExpire"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.uskeyExpire);
            if (message.pt4token != null && Object.hasOwnProperty.call(message, "pt4token"))
                $root.KeyInfo.encode(message.pt4token, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };
    
        /**
         * Encodes the specified WebKey message, length delimited. Does not implicitly {@link WebKey.verify|verify} messages.
         * @function encodeDelimited
         * @memberof WebKey
         * @static
         * @param {IWebKey} message WebKey message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WebKey.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };
    
        /**
         * Decodes a WebKey message from the specified reader or buffer.
         * @function decode
         * @memberof WebKey
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {WebKey} WebKey
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WebKey.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.WebKey();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1: {
                        message.domain = reader.string();
                        break;
                    }
                case 2: {
                        message.key = reader.string();
                        break;
                    }
                case 3: {
                        message.keyExpire = reader.int64();
                        break;
                    }
                case 4: {
                        message.uskey = reader.string();
                        break;
                    }
                case 5: {
                        message.uskeyExpire = reader.int64();
                        break;
                    }
                case 6: {
                        message.pt4token = $root.KeyInfo.decode(reader, reader.uint32());
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };
    
        /**
         * Decodes a WebKey message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof WebKey
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {WebKey} WebKey
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WebKey.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };
    
        /**
         * Verifies a WebKey message.
         * @function verify
         * @memberof WebKey
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        WebKey.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.domain != null && message.hasOwnProperty("domain"))
                if (!$util.isString(message.domain))
                    return "domain: string expected";
            if (message.key != null && message.hasOwnProperty("key"))
                if (!$util.isString(message.key))
                    return "key: string expected";
            if (message.keyExpire != null && message.hasOwnProperty("keyExpire"))
                if (!$util.isInteger(message.keyExpire) && !(message.keyExpire && $util.isInteger(message.keyExpire.low) && $util.isInteger(message.keyExpire.high)))
                    return "keyExpire: integer|Long expected";
            if (message.uskey != null && message.hasOwnProperty("uskey"))
                if (!$util.isString(message.uskey))
                    return "uskey: string expected";
            if (message.uskeyExpire != null && message.hasOwnProperty("uskeyExpire"))
                if (!$util.isInteger(message.uskeyExpire) && !(message.uskeyExpire && $util.isInteger(message.uskeyExpire.low) && $util.isInteger(message.uskeyExpire.high)))
                    return "uskeyExpire: integer|Long expected";
            if (message.pt4token != null && message.hasOwnProperty("pt4token")) {
                var error = $root.KeyInfo.verify(message.pt4token);
                if (error)
                    return "pt4token." + error;
            }
            return null;
        };
    
        /**
         * Creates a WebKey message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof WebKey
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {WebKey} WebKey
         */
        WebKey.fromObject = function fromObject(object) {
            if (object instanceof $root.WebKey)
                return object;
            var message = new $root.WebKey();
            if (object.domain != null)
                message.domain = String(object.domain);
            if (object.key != null)
                message.key = String(object.key);
            if (object.keyExpire != null)
                if ($util.Long)
                    (message.keyExpire = $util.Long.fromValue(object.keyExpire)).unsigned = false;
                else if (typeof object.keyExpire === "string")
                    message.keyExpire = parseInt(object.keyExpire, 10);
                else if (typeof object.keyExpire === "number")
                    message.keyExpire = object.keyExpire;
                else if (typeof object.keyExpire === "object")
                    message.keyExpire = new $util.LongBits(object.keyExpire.low >>> 0, object.keyExpire.high >>> 0).toNumber();
            if (object.uskey != null)
                message.uskey = String(object.uskey);
            if (object.uskeyExpire != null)
                if ($util.Long)
                    (message.uskeyExpire = $util.Long.fromValue(object.uskeyExpire)).unsigned = false;
                else if (typeof object.uskeyExpire === "string")
                    message.uskeyExpire = parseInt(object.uskeyExpire, 10);
                else if (typeof object.uskeyExpire === "number")
                    message.uskeyExpire = object.uskeyExpire;
                else if (typeof object.uskeyExpire === "object")
                    message.uskeyExpire = new $util.LongBits(object.uskeyExpire.low >>> 0, object.uskeyExpire.high >>> 0).toNumber();
            if (object.pt4token != null) {
                if (typeof object.pt4token !== "object")
                    throw TypeError(".WebKey.pt4token: object expected");
                message.pt4token = $root.KeyInfo.fromObject(object.pt4token);
            }
            return message;
        };
    
        /**
         * Creates a plain object from a WebKey message. Also converts values to other types if specified.
         * @function toObject
         * @memberof WebKey
         * @static
         * @param {WebKey} message WebKey
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        WebKey.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.domain = "";
                object.key = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.keyExpire = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.keyExpire = options.longs === String ? "0" : 0;
                object.uskey = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.uskeyExpire = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.uskeyExpire = options.longs === String ? "0" : 0;
                object.pt4token = null;
            }
            if (message.domain != null && message.hasOwnProperty("domain"))
                object.domain = message.domain;
            if (message.key != null && message.hasOwnProperty("key"))
                object.key = message.key;
            if (message.keyExpire != null && message.hasOwnProperty("keyExpire"))
                if (typeof message.keyExpire === "number")
                    object.keyExpire = options.longs === String ? String(message.keyExpire) : message.keyExpire;
                else
                    object.keyExpire = options.longs === String ? $util.Long.prototype.toString.call(message.keyExpire) : options.longs === Number ? new $util.LongBits(message.keyExpire.low >>> 0, message.keyExpire.high >>> 0).toNumber() : message.keyExpire;
            if (message.uskey != null && message.hasOwnProperty("uskey"))
                object.uskey = message.uskey;
            if (message.uskeyExpire != null && message.hasOwnProperty("uskeyExpire"))
                if (typeof message.uskeyExpire === "number")
                    object.uskeyExpire = options.longs === String ? String(message.uskeyExpire) : message.uskeyExpire;
                else
                    object.uskeyExpire = options.longs === String ? $util.Long.prototype.toString.call(message.uskeyExpire) : options.longs === Number ? new $util.LongBits(message.uskeyExpire.low >>> 0, message.uskeyExpire.high >>> 0).toNumber() : message.uskeyExpire;
            if (message.pt4token != null && message.hasOwnProperty("pt4token"))
                object.pt4token = $root.KeyInfo.toObject(message.pt4token, options);
            return object;
        };
    
        /**
         * Converts this WebKey to JSON.
         * @function toJSON
         * @memberof WebKey
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        WebKey.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };
    
        /**
         * Gets the default type url for WebKey
         * @function getTypeUrl
         * @memberof WebKey
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        WebKey.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/WebKey";
        };
    
        return WebKey;
    })();
    
    $root.GetWebKeyRsp = (function() {
    
        /**
         * Properties of a GetWebKeyRsp.
         * @exports IGetWebKeyRsp
         * @interface IGetWebKeyRsp
         * @property {Array.<IWebKey>|null} [webKeys] GetWebKeyRsp webKeys
         */
    
        /**
         * Constructs a new GetWebKeyRsp.
         * @exports GetWebKeyRsp
         * @classdesc Represents a GetWebKeyRsp.
         * @implements IGetWebKeyRsp
         * @constructor
         * @param {IGetWebKeyRsp=} [properties] Properties to set
         */
        function GetWebKeyRsp(properties) {
            this.webKeys = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }
    
        /**
         * GetWebKeyRsp webKeys.
         * @member {Array.<IWebKey>} webKeys
         * @memberof GetWebKeyRsp
         * @instance
         */
        GetWebKeyRsp.prototype.webKeys = $util.emptyArray;
    
        /**
         * Creates a new GetWebKeyRsp instance using the specified properties.
         * @function create
         * @memberof GetWebKeyRsp
         * @static
         * @param {IGetWebKeyRsp=} [properties] Properties to set
         * @returns {GetWebKeyRsp} GetWebKeyRsp instance
         */
        GetWebKeyRsp.create = function create(properties) {
            return new GetWebKeyRsp(properties);
        };
    
        /**
         * Encodes the specified GetWebKeyRsp message. Does not implicitly {@link GetWebKeyRsp.verify|verify} messages.
         * @function encode
         * @memberof GetWebKeyRsp
         * @static
         * @param {IGetWebKeyRsp} message GetWebKeyRsp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetWebKeyRsp.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.webKeys != null && message.webKeys.length)
                for (var i = 0; i < message.webKeys.length; ++i)
                    $root.WebKey.encode(message.webKeys[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };
    
        /**
         * Encodes the specified GetWebKeyRsp message, length delimited. Does not implicitly {@link GetWebKeyRsp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof GetWebKeyRsp
         * @static
         * @param {IGetWebKeyRsp} message GetWebKeyRsp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetWebKeyRsp.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };
    
        /**
         * Decodes a GetWebKeyRsp message from the specified reader or buffer.
         * @function decode
         * @memberof GetWebKeyRsp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {GetWebKeyRsp} GetWebKeyRsp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetWebKeyRsp.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.GetWebKeyRsp();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1: {
                        if (!(message.webKeys && message.webKeys.length))
                            message.webKeys = [];
                        message.webKeys.push($root.WebKey.decode(reader, reader.uint32()));
                        break;
                    }
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };
    
        /**
         * Decodes a GetWebKeyRsp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof GetWebKeyRsp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {GetWebKeyRsp} GetWebKeyRsp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetWebKeyRsp.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };
    
        /**
         * Verifies a GetWebKeyRsp message.
         * @function verify
         * @memberof GetWebKeyRsp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetWebKeyRsp.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.webKeys != null && message.hasOwnProperty("webKeys")) {
                if (!Array.isArray(message.webKeys))
                    return "webKeys: array expected";
                for (var i = 0; i < message.webKeys.length; ++i) {
                    var error = $root.WebKey.verify(message.webKeys[i]);
                    if (error)
                        return "webKeys." + error;
                }
            }
            return null;
        };
    
        /**
         * Creates a GetWebKeyRsp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof GetWebKeyRsp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {GetWebKeyRsp} GetWebKeyRsp
         */
        GetWebKeyRsp.fromObject = function fromObject(object) {
            if (object instanceof $root.GetWebKeyRsp)
                return object;
            var message = new $root.GetWebKeyRsp();
            if (object.webKeys) {
                if (!Array.isArray(object.webKeys))
                    throw TypeError(".GetWebKeyRsp.webKeys: array expected");
                message.webKeys = [];
                for (var i = 0; i < object.webKeys.length; ++i) {
                    if (typeof object.webKeys[i] !== "object")
                        throw TypeError(".GetWebKeyRsp.webKeys: object expected");
                    message.webKeys[i] = $root.WebKey.fromObject(object.webKeys[i]);
                }
            }
            return message;
        };
    
        /**
         * Creates a plain object from a GetWebKeyRsp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof GetWebKeyRsp
         * @static
         * @param {GetWebKeyRsp} message GetWebKeyRsp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetWebKeyRsp.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.webKeys = [];
            if (message.webKeys && message.webKeys.length) {
                object.webKeys = [];
                for (var j = 0; j < message.webKeys.length; ++j)
                    object.webKeys[j] = $root.WebKey.toObject(message.webKeys[j], options);
            }
            return object;
        };
    
        /**
         * Converts this GetWebKeyRsp to JSON.
         * @function toJSON
         * @memberof GetWebKeyRsp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetWebKeyRsp.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };
    
        /**
         * Gets the default type url for GetWebKeyRsp
         * @function getTypeUrl
         * @memberof GetWebKeyRsp
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetWebKeyRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/GetWebKeyRsp";
        };
    
        return GetWebKeyRsp;
    })();
    
    $root.google = (function() {
    
        /**
         * Namespace google.
         * @exports google
         * @namespace
         */
        var google = {};
    
        google.protobuf = (function() {
    
            /**
             * Namespace protobuf.
             * @memberof google
             * @namespace
             */
            var protobuf = {};
    
            protobuf.Empty = (function() {
    
                /**
                 * Properties of an Empty.
                 * @memberof google.protobuf
                 * @interface IEmpty
                 */
    
                /**
                 * Constructs a new Empty.
                 * @memberof google.protobuf
                 * @classdesc Represents an Empty.
                 * @implements IEmpty
                 * @constructor
                 * @param {google.protobuf.IEmpty=} [properties] Properties to set
                 */
                function Empty(properties) {
                    if (properties)
                        for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }
    
                /**
                 * Creates a new Empty instance using the specified properties.
                 * @function create
                 * @memberof google.protobuf.Empty
                 * @static
                 * @param {google.protobuf.IEmpty=} [properties] Properties to set
                 * @returns {google.protobuf.Empty} Empty instance
                 */
                Empty.create = function create(properties) {
                    return new Empty(properties);
                };
    
                /**
                 * Encodes the specified Empty message. Does not implicitly {@link google.protobuf.Empty.verify|verify} messages.
                 * @function encode
                 * @memberof google.protobuf.Empty
                 * @static
                 * @param {google.protobuf.IEmpty} message Empty message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                Empty.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    return writer;
                };
    
                /**
                 * Encodes the specified Empty message, length delimited. Does not implicitly {@link google.protobuf.Empty.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof google.protobuf.Empty
                 * @static
                 * @param {google.protobuf.IEmpty} message Empty message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                Empty.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };
    
                /**
                 * Decodes an Empty message from the specified reader or buffer.
                 * @function decode
                 * @memberof google.protobuf.Empty
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {google.protobuf.Empty} Empty
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                Empty.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    var end = length === undefined ? reader.len : reader.pos + length, message = new $root.google.protobuf.Empty();
                    while (reader.pos < end) {
                        var tag = reader.uint32();
                        switch (tag >>> 3) {
                        default:
                            reader.skipType(tag & 7);
                            break;
                        }
                    }
                    return message;
                };
    
                /**
                 * Decodes an Empty message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof google.protobuf.Empty
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {google.protobuf.Empty} Empty
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                Empty.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };
    
                /**
                 * Verifies an Empty message.
                 * @function verify
                 * @memberof google.protobuf.Empty
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                Empty.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    return null;
                };
    
                /**
                 * Creates an Empty message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof google.protobuf.Empty
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {google.protobuf.Empty} Empty
                 */
                Empty.fromObject = function fromObject(object) {
                    if (object instanceof $root.google.protobuf.Empty)
                        return object;
                    return new $root.google.protobuf.Empty();
                };
    
                /**
                 * Creates a plain object from an Empty message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof google.protobuf.Empty
                 * @static
                 * @param {google.protobuf.Empty} message Empty
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                Empty.toObject = function toObject() {
                    return {};
                };
    
                /**
                 * Converts this Empty to JSON.
                 * @function toJSON
                 * @memberof google.protobuf.Empty
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                Empty.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };
    
                /**
                 * Gets the default type url for Empty
                 * @function getTypeUrl
                 * @memberof google.protobuf.Empty
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                Empty.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/google.protobuf.Empty";
                };
    
                return Empty;
            })();
    
            return protobuf;
        })();
    
        return google;
    })();

    return $root;
});
