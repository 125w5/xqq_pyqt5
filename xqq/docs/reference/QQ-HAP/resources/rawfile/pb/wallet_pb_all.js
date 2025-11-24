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
    var $root = $protobuf.roots.wallet || ($protobuf.roots.wallet = {});
    
    $root.trpc = (function() {
    
        /**
         * Namespace trpc.
         * @exports trpc
         * @namespace
         */
        var trpc = {};
    
        trpc.qwallet = (function() {
    
            /**
             * Namespace qwallet.
             * @memberof trpc
             * @namespace
             */
            var qwallet = {};
    
            qwallet.homepage = (function() {
    
                /**
                 * Namespace homepage.
                 * @memberof trpc.qwallet
                 * @namespace
                 */
                var homepage = {};
    
                homepage.Mqq = (function() {
    
                    /**
                     * Constructs a new Mqq service.
                     * @memberof trpc.qwallet.homepage
                     * @classdesc Represents a Mqq
                     * @extends $protobuf.rpc.Service
                     * @constructor
                     * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
                     * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
                     * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
                     */
                    function Mqq(rpcImpl, requestDelimited, responseDelimited) {
                        $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
                    }
    
                    (Mqq.prototype = Object.create($protobuf.rpc.Service.prototype)).constructor = Mqq;
    
                    /**
                     * Creates new Mqq service using the specified rpc implementation.
                     * @function create
                     * @memberof trpc.qwallet.homepage.Mqq
                     * @static
                     * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
                     * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
                     * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
                     * @returns {Mqq} RPC service. Useful where requests and/or responses are streamed.
                     */
                    Mqq.create = function create(rpcImpl, requestDelimited, responseDelimited) {
                        return new this(rpcImpl, requestDelimited, responseDelimited);
                    };
    
                    /**
                     * Callback as used by {@link trpc.qwallet.homepage.Mqq#account}.
                     * @memberof trpc.qwallet.homepage.Mqq
                     * @typedef AccountCallback
                     * @type {function}
                     * @param {Error|null} error Error, if any
                     * @param {trpc.qwallet.homepage.AccountRsp} [response] AccountRsp
                     */
    
                    /**
                     * Calls Account.
                     * @function account
                     * @memberof trpc.qwallet.homepage.Mqq
                     * @instance
                     * @param {trpc.qwallet.homepage.IAccountReq} request AccountReq message or plain object
                     * @param {trpc.qwallet.homepage.Mqq.AccountCallback} callback Node-style callback called with the error, if any, and AccountRsp
                     * @returns {undefined}
                     * @variation 1
                     */
                    Object.defineProperty(Mqq.prototype.account = function account(request, callback) {
                        return this.rpcCall(account, $root.trpc.qwallet.homepage.AccountReq, $root.trpc.qwallet.homepage.AccountRsp, request, callback);
                    }, "name", { value: "Account" });
    
                    /**
                     * Calls Account.
                     * @function account
                     * @memberof trpc.qwallet.homepage.Mqq
                     * @instance
                     * @param {trpc.qwallet.homepage.IAccountReq} request AccountReq message or plain object
                     * @returns {Promise<trpc.qwallet.homepage.AccountRsp>} Promise
                     * @variation 2
                     */
    
                    return Mqq;
                })();
    
                homepage.CftAccount = (function() {
    
                    /**
                     * Properties of a CftAccount.
                     * @memberof trpc.qwallet.homepage
                     * @interface ICftAccount
                     * @property {trpc.qwallet.homepage.AuthenAccountType|null} [authenAccountType] CftAccount authenAccountType
                     * @property {trpc.qwallet.homepage.IHref|null} [goRealname] CftAccount goRealname
                     * @property {number|Long|null} [balance] CftAccount balance
                     */
    
                    /**
                     * Constructs a new CftAccount.
                     * @memberof trpc.qwallet.homepage
                     * @classdesc Represents a CftAccount.
                     * @implements ICftAccount
                     * @constructor
                     * @param {trpc.qwallet.homepage.ICftAccount=} [properties] Properties to set
                     */
                    function CftAccount(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * CftAccount authenAccountType.
                     * @member {trpc.qwallet.homepage.AuthenAccountType} authenAccountType
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @instance
                     */
                    CftAccount.prototype.authenAccountType = 0;
    
                    /**
                     * CftAccount goRealname.
                     * @member {trpc.qwallet.homepage.IHref|null|undefined} goRealname
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @instance
                     */
                    CftAccount.prototype.goRealname = null;
    
                    /**
                     * CftAccount balance.
                     * @member {number|Long} balance
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @instance
                     */
                    CftAccount.prototype.balance = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * Creates a new CftAccount instance using the specified properties.
                     * @function create
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @static
                     * @param {trpc.qwallet.homepage.ICftAccount=} [properties] Properties to set
                     * @returns {trpc.qwallet.homepage.CftAccount} CftAccount instance
                     */
                    CftAccount.create = function create(properties) {
                        return new CftAccount(properties);
                    };
    
                    /**
                     * Encodes the specified CftAccount message. Does not implicitly {@link trpc.qwallet.homepage.CftAccount.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @static
                     * @param {trpc.qwallet.homepage.ICftAccount} message CftAccount message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    CftAccount.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.authenAccountType != null && Object.hasOwnProperty.call(message, "authenAccountType"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.authenAccountType);
                        if (message.goRealname != null && Object.hasOwnProperty.call(message, "goRealname"))
                            $root.trpc.qwallet.homepage.Href.encode(message.goRealname, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
                        if (message.balance != null && Object.hasOwnProperty.call(message, "balance"))
                            writer.uint32(/* id 3, wireType 0 =*/24).int64(message.balance);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified CftAccount message, length delimited. Does not implicitly {@link trpc.qwallet.homepage.CftAccount.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @static
                     * @param {trpc.qwallet.homepage.ICftAccount} message CftAccount message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    CftAccount.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a CftAccount message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qwallet.homepage.CftAccount} CftAccount
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    CftAccount.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qwallet.homepage.CftAccount();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.authenAccountType = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.goRealname = $root.trpc.qwallet.homepage.Href.decode(reader, reader.uint32());
                                    break;
                                }
                            case 3: {
                                    message.balance = reader.int64();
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
                     * Decodes a CftAccount message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qwallet.homepage.CftAccount} CftAccount
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    CftAccount.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a CftAccount message.
                     * @function verify
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    CftAccount.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.authenAccountType != null && message.hasOwnProperty("authenAccountType"))
                            switch (message.authenAccountType) {
                            default:
                                return "authenAccountType: enum value expected";
                            case 0:
                            case 1:
                            case 2:
                            case 3:
                                break;
                            }
                        if (message.goRealname != null && message.hasOwnProperty("goRealname")) {
                            var error = $root.trpc.qwallet.homepage.Href.verify(message.goRealname);
                            if (error)
                                return "goRealname." + error;
                        }
                        if (message.balance != null && message.hasOwnProperty("balance"))
                            if (!$util.isInteger(message.balance) && !(message.balance && $util.isInteger(message.balance.low) && $util.isInteger(message.balance.high)))
                                return "balance: integer|Long expected";
                        return null;
                    };
    
                    /**
                     * Creates a CftAccount message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qwallet.homepage.CftAccount} CftAccount
                     */
                    CftAccount.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qwallet.homepage.CftAccount)
                            return object;
                        var message = new $root.trpc.qwallet.homepage.CftAccount();
                        switch (object.authenAccountType) {
                        default:
                            if (typeof object.authenAccountType === "number") {
                                message.authenAccountType = object.authenAccountType;
                                break;
                            }
                            break;
                        case "TYPE0":
                        case 0:
                            message.authenAccountType = 0;
                            break;
                        case "TYPE1":
                        case 1:
                            message.authenAccountType = 1;
                            break;
                        case "TYPE2":
                        case 2:
                            message.authenAccountType = 2;
                            break;
                        case "TYPE3":
                        case 3:
                            message.authenAccountType = 3;
                            break;
                        }
                        if (object.goRealname != null) {
                            if (typeof object.goRealname !== "object")
                                throw TypeError(".trpc.qwallet.homepage.CftAccount.goRealname: object expected");
                            message.goRealname = $root.trpc.qwallet.homepage.Href.fromObject(object.goRealname);
                        }
                        if (object.balance != null)
                            if ($util.Long)
                                (message.balance = $util.Long.fromValue(object.balance)).unsigned = false;
                            else if (typeof object.balance === "string")
                                message.balance = parseInt(object.balance, 10);
                            else if (typeof object.balance === "number")
                                message.balance = object.balance;
                            else if (typeof object.balance === "object")
                                message.balance = new $util.LongBits(object.balance.low >>> 0, object.balance.high >>> 0).toNumber();
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a CftAccount message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @static
                     * @param {trpc.qwallet.homepage.CftAccount} message CftAccount
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    CftAccount.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.authenAccountType = options.enums === String ? "TYPE0" : 0;
                            object.goRealname = null;
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.balance = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.balance = options.longs === String ? "0" : 0;
                        }
                        if (message.authenAccountType != null && message.hasOwnProperty("authenAccountType"))
                            object.authenAccountType = options.enums === String ? $root.trpc.qwallet.homepage.AuthenAccountType[message.authenAccountType] === undefined ? message.authenAccountType : $root.trpc.qwallet.homepage.AuthenAccountType[message.authenAccountType] : message.authenAccountType;
                        if (message.goRealname != null && message.hasOwnProperty("goRealname"))
                            object.goRealname = $root.trpc.qwallet.homepage.Href.toObject(message.goRealname, options);
                        if (message.balance != null && message.hasOwnProperty("balance"))
                            if (typeof message.balance === "number")
                                object.balance = options.longs === String ? String(message.balance) : message.balance;
                            else
                                object.balance = options.longs === String ? $util.Long.prototype.toString.call(message.balance) : options.longs === Number ? new $util.LongBits(message.balance.low >>> 0, message.balance.high >>> 0).toNumber() : message.balance;
                        return object;
                    };
    
                    /**
                     * Converts this CftAccount to JSON.
                     * @function toJSON
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    CftAccount.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for CftAccount
                     * @function getTypeUrl
                     * @memberof trpc.qwallet.homepage.CftAccount
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    CftAccount.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qwallet.homepage.CftAccount";
                    };
    
                    return CftAccount;
                })();
    
                /**
                 * AuthenAccountType enum.
                 * @name trpc.qwallet.homepage.AuthenAccountType
                 * @enum {number}
                 * @property {number} TYPE0=0 TYPE0 value
                 * @property {number} TYPE1=1 TYPE1 value
                 * @property {number} TYPE2=2 TYPE2 value
                 * @property {number} TYPE3=3 TYPE3 value
                 */
                homepage.AuthenAccountType = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "TYPE0"] = 0;
                    values[valuesById[1] = "TYPE1"] = 1;
                    values[valuesById[2] = "TYPE2"] = 2;
                    values[valuesById[3] = "TYPE3"] = 3;
                    return values;
                })();
    
                homepage.Href = (function() {
    
                    /**
                     * Properties of a Href.
                     * @memberof trpc.qwallet.homepage
                     * @interface IHref
                     * @property {string|null} [url] Href url
                     * @property {trpc.qwallet.homepage.HrefType|null} [hType] Href hType
                     * @property {string|null} [text] Href text
                     */
    
                    /**
                     * Constructs a new Href.
                     * @memberof trpc.qwallet.homepage
                     * @classdesc Represents a Href.
                     * @implements IHref
                     * @constructor
                     * @param {trpc.qwallet.homepage.IHref=} [properties] Properties to set
                     */
                    function Href(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * Href url.
                     * @member {string} url
                     * @memberof trpc.qwallet.homepage.Href
                     * @instance
                     */
                    Href.prototype.url = "";
    
                    /**
                     * Href hType.
                     * @member {trpc.qwallet.homepage.HrefType} hType
                     * @memberof trpc.qwallet.homepage.Href
                     * @instance
                     */
                    Href.prototype.hType = 0;
    
                    /**
                     * Href text.
                     * @member {string} text
                     * @memberof trpc.qwallet.homepage.Href
                     * @instance
                     */
                    Href.prototype.text = "";
    
                    /**
                     * Creates a new Href instance using the specified properties.
                     * @function create
                     * @memberof trpc.qwallet.homepage.Href
                     * @static
                     * @param {trpc.qwallet.homepage.IHref=} [properties] Properties to set
                     * @returns {trpc.qwallet.homepage.Href} Href instance
                     */
                    Href.create = function create(properties) {
                        return new Href(properties);
                    };
    
                    /**
                     * Encodes the specified Href message. Does not implicitly {@link trpc.qwallet.homepage.Href.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qwallet.homepage.Href
                     * @static
                     * @param {trpc.qwallet.homepage.IHref} message Href message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Href.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.url);
                        if (message.hType != null && Object.hasOwnProperty.call(message, "hType"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.hType);
                        if (message.text != null && Object.hasOwnProperty.call(message, "text"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.text);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified Href message, length delimited. Does not implicitly {@link trpc.qwallet.homepage.Href.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qwallet.homepage.Href
                     * @static
                     * @param {trpc.qwallet.homepage.IHref} message Href message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Href.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a Href message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qwallet.homepage.Href
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qwallet.homepage.Href} Href
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Href.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qwallet.homepage.Href();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.url = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.hType = reader.int32();
                                    break;
                                }
                            case 3: {
                                    message.text = reader.string();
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
                     * Decodes a Href message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qwallet.homepage.Href
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qwallet.homepage.Href} Href
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Href.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a Href message.
                     * @function verify
                     * @memberof trpc.qwallet.homepage.Href
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    Href.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.url != null && message.hasOwnProperty("url"))
                            if (!$util.isString(message.url))
                                return "url: string expected";
                        if (message.hType != null && message.hasOwnProperty("hType"))
                            switch (message.hType) {
                            default:
                                return "hType: enum value expected";
                            case 0:
                            case 1:
                                break;
                            }
                        if (message.text != null && message.hasOwnProperty("text"))
                            if (!$util.isString(message.text))
                                return "text: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a Href message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qwallet.homepage.Href
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qwallet.homepage.Href} Href
                     */
                    Href.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qwallet.homepage.Href)
                            return object;
                        var message = new $root.trpc.qwallet.homepage.Href();
                        if (object.url != null)
                            message.url = String(object.url);
                        switch (object.hType) {
                        default:
                            if (typeof object.hType === "number") {
                                message.hType = object.hType;
                                break;
                            }
                            break;
                        case "DIRECT":
                        case 0:
                            message.hType = 0;
                            break;
                        case "QRCODE":
                        case 1:
                            message.hType = 1;
                            break;
                        }
                        if (object.text != null)
                            message.text = String(object.text);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a Href message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qwallet.homepage.Href
                     * @static
                     * @param {trpc.qwallet.homepage.Href} message Href
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Href.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.url = "";
                            object.hType = options.enums === String ? "DIRECT" : 0;
                            object.text = "";
                        }
                        if (message.url != null && message.hasOwnProperty("url"))
                            object.url = message.url;
                        if (message.hType != null && message.hasOwnProperty("hType"))
                            object.hType = options.enums === String ? $root.trpc.qwallet.homepage.HrefType[message.hType] === undefined ? message.hType : $root.trpc.qwallet.homepage.HrefType[message.hType] : message.hType;
                        if (message.text != null && message.hasOwnProperty("text"))
                            object.text = message.text;
                        return object;
                    };
    
                    /**
                     * Converts this Href to JSON.
                     * @function toJSON
                     * @memberof trpc.qwallet.homepage.Href
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Href.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for Href
                     * @function getTypeUrl
                     * @memberof trpc.qwallet.homepage.Href
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    Href.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qwallet.homepage.Href";
                    };
    
                    return Href;
                })();
    
                /**
                 * HrefType enum.
                 * @name trpc.qwallet.homepage.HrefType
                 * @enum {number}
                 * @property {number} DIRECT=0 DIRECT value
                 * @property {number} QRCODE=1 QRCODE value
                 */
                homepage.HrefType = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "DIRECT"] = 0;
                    values[valuesById[1] = "QRCODE"] = 1;
                    return values;
                })();
    
                homepage.AccountReq = (function() {
    
                    /**
                     * Properties of an AccountReq.
                     * @memberof trpc.qwallet.homepage
                     * @interface IAccountReq
                     * @property {string|null} [sourceId] AccountReq sourceId
                     */
    
                    /**
                     * Constructs a new AccountReq.
                     * @memberof trpc.qwallet.homepage
                     * @classdesc Represents an AccountReq.
                     * @implements IAccountReq
                     * @constructor
                     * @param {trpc.qwallet.homepage.IAccountReq=} [properties] Properties to set
                     */
                    function AccountReq(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * AccountReq sourceId.
                     * @member {string} sourceId
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @instance
                     */
                    AccountReq.prototype.sourceId = "";
    
                    /**
                     * Creates a new AccountReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @static
                     * @param {trpc.qwallet.homepage.IAccountReq=} [properties] Properties to set
                     * @returns {trpc.qwallet.homepage.AccountReq} AccountReq instance
                     */
                    AccountReq.create = function create(properties) {
                        return new AccountReq(properties);
                    };
    
                    /**
                     * Encodes the specified AccountReq message. Does not implicitly {@link trpc.qwallet.homepage.AccountReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @static
                     * @param {trpc.qwallet.homepage.IAccountReq} message AccountReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    AccountReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.sourceId != null && Object.hasOwnProperty.call(message, "sourceId"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.sourceId);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified AccountReq message, length delimited. Does not implicitly {@link trpc.qwallet.homepage.AccountReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @static
                     * @param {trpc.qwallet.homepage.IAccountReq} message AccountReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    AccountReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes an AccountReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qwallet.homepage.AccountReq} AccountReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    AccountReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qwallet.homepage.AccountReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.sourceId = reader.string();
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
                     * Decodes an AccountReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qwallet.homepage.AccountReq} AccountReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    AccountReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies an AccountReq message.
                     * @function verify
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    AccountReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.sourceId != null && message.hasOwnProperty("sourceId"))
                            if (!$util.isString(message.sourceId))
                                return "sourceId: string expected";
                        return null;
                    };
    
                    /**
                     * Creates an AccountReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qwallet.homepage.AccountReq} AccountReq
                     */
                    AccountReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qwallet.homepage.AccountReq)
                            return object;
                        var message = new $root.trpc.qwallet.homepage.AccountReq();
                        if (object.sourceId != null)
                            message.sourceId = String(object.sourceId);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from an AccountReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @static
                     * @param {trpc.qwallet.homepage.AccountReq} message AccountReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    AccountReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            object.sourceId = "";
                        if (message.sourceId != null && message.hasOwnProperty("sourceId"))
                            object.sourceId = message.sourceId;
                        return object;
                    };
    
                    /**
                     * Converts this AccountReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    AccountReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for AccountReq
                     * @function getTypeUrl
                     * @memberof trpc.qwallet.homepage.AccountReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    AccountReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qwallet.homepage.AccountReq";
                    };
    
                    return AccountReq;
                })();
    
                homepage.AccountRsp = (function() {
    
                    /**
                     * Properties of an AccountRsp.
                     * @memberof trpc.qwallet.homepage
                     * @interface IAccountRsp
                     * @property {trpc.qwallet.homepage.ICftAccount|null} [cftAccount] AccountRsp cftAccount
                     */
    
                    /**
                     * Constructs a new AccountRsp.
                     * @memberof trpc.qwallet.homepage
                     * @classdesc Represents an AccountRsp.
                     * @implements IAccountRsp
                     * @constructor
                     * @param {trpc.qwallet.homepage.IAccountRsp=} [properties] Properties to set
                     */
                    function AccountRsp(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * AccountRsp cftAccount.
                     * @member {trpc.qwallet.homepage.ICftAccount|null|undefined} cftAccount
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @instance
                     */
                    AccountRsp.prototype.cftAccount = null;
    
                    /**
                     * Creates a new AccountRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @static
                     * @param {trpc.qwallet.homepage.IAccountRsp=} [properties] Properties to set
                     * @returns {trpc.qwallet.homepage.AccountRsp} AccountRsp instance
                     */
                    AccountRsp.create = function create(properties) {
                        return new AccountRsp(properties);
                    };
    
                    /**
                     * Encodes the specified AccountRsp message. Does not implicitly {@link trpc.qwallet.homepage.AccountRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @static
                     * @param {trpc.qwallet.homepage.IAccountRsp} message AccountRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    AccountRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.cftAccount != null && Object.hasOwnProperty.call(message, "cftAccount"))
                            $root.trpc.qwallet.homepage.CftAccount.encode(message.cftAccount, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified AccountRsp message, length delimited. Does not implicitly {@link trpc.qwallet.homepage.AccountRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @static
                     * @param {trpc.qwallet.homepage.IAccountRsp} message AccountRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    AccountRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes an AccountRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qwallet.homepage.AccountRsp} AccountRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    AccountRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qwallet.homepage.AccountRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.cftAccount = $root.trpc.qwallet.homepage.CftAccount.decode(reader, reader.uint32());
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
                     * Decodes an AccountRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qwallet.homepage.AccountRsp} AccountRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    AccountRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies an AccountRsp message.
                     * @function verify
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    AccountRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.cftAccount != null && message.hasOwnProperty("cftAccount")) {
                            var error = $root.trpc.qwallet.homepage.CftAccount.verify(message.cftAccount);
                            if (error)
                                return "cftAccount." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates an AccountRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qwallet.homepage.AccountRsp} AccountRsp
                     */
                    AccountRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qwallet.homepage.AccountRsp)
                            return object;
                        var message = new $root.trpc.qwallet.homepage.AccountRsp();
                        if (object.cftAccount != null) {
                            if (typeof object.cftAccount !== "object")
                                throw TypeError(".trpc.qwallet.homepage.AccountRsp.cftAccount: object expected");
                            message.cftAccount = $root.trpc.qwallet.homepage.CftAccount.fromObject(object.cftAccount);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from an AccountRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @static
                     * @param {trpc.qwallet.homepage.AccountRsp} message AccountRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    AccountRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            object.cftAccount = null;
                        if (message.cftAccount != null && message.hasOwnProperty("cftAccount"))
                            object.cftAccount = $root.trpc.qwallet.homepage.CftAccount.toObject(message.cftAccount, options);
                        return object;
                    };
    
                    /**
                     * Converts this AccountRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    AccountRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for AccountRsp
                     * @function getTypeUrl
                     * @memberof trpc.qwallet.homepage.AccountRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    AccountRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qwallet.homepage.AccountRsp";
                    };
    
                    return AccountRsp;
                })();
    
                return homepage;
            })();
    
            qwallet.regbind = (function() {
    
                /**
                 * Namespace regbind.
                 * @memberof trpc.qwallet
                 * @namespace
                 */
                var regbind = {};
    
                regbind.GetFaceTokenReq = (function() {
    
                    /**
                     * Properties of a GetFaceTokenReq.
                     * @memberof trpc.qwallet.regbind
                     * @interface IGetFaceTokenReq
                     * @property {string|null} [reserved] GetFaceTokenReq reserved
                     */
    
                    /**
                     * Constructs a new GetFaceTokenReq.
                     * @memberof trpc.qwallet.regbind
                     * @classdesc Represents a GetFaceTokenReq.
                     * @implements IGetFaceTokenReq
                     * @constructor
                     * @param {trpc.qwallet.regbind.IGetFaceTokenReq=} [properties] Properties to set
                     */
                    function GetFaceTokenReq(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetFaceTokenReq reserved.
                     * @member {string} reserved
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @instance
                     */
                    GetFaceTokenReq.prototype.reserved = "";
    
                    /**
                     * Creates a new GetFaceTokenReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @static
                     * @param {trpc.qwallet.regbind.IGetFaceTokenReq=} [properties] Properties to set
                     * @returns {trpc.qwallet.regbind.GetFaceTokenReq} GetFaceTokenReq instance
                     */
                    GetFaceTokenReq.create = function create(properties) {
                        return new GetFaceTokenReq(properties);
                    };
    
                    /**
                     * Encodes the specified GetFaceTokenReq message. Does not implicitly {@link trpc.qwallet.regbind.GetFaceTokenReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @static
                     * @param {trpc.qwallet.regbind.IGetFaceTokenReq} message GetFaceTokenReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetFaceTokenReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.reserved != null && Object.hasOwnProperty.call(message, "reserved"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.reserved);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetFaceTokenReq message, length delimited. Does not implicitly {@link trpc.qwallet.regbind.GetFaceTokenReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @static
                     * @param {trpc.qwallet.regbind.IGetFaceTokenReq} message GetFaceTokenReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetFaceTokenReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetFaceTokenReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qwallet.regbind.GetFaceTokenReq} GetFaceTokenReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetFaceTokenReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qwallet.regbind.GetFaceTokenReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.reserved = reader.string();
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
                     * Decodes a GetFaceTokenReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qwallet.regbind.GetFaceTokenReq} GetFaceTokenReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetFaceTokenReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetFaceTokenReq message.
                     * @function verify
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetFaceTokenReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.reserved != null && message.hasOwnProperty("reserved"))
                            if (!$util.isString(message.reserved))
                                return "reserved: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a GetFaceTokenReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qwallet.regbind.GetFaceTokenReq} GetFaceTokenReq
                     */
                    GetFaceTokenReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qwallet.regbind.GetFaceTokenReq)
                            return object;
                        var message = new $root.trpc.qwallet.regbind.GetFaceTokenReq();
                        if (object.reserved != null)
                            message.reserved = String(object.reserved);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetFaceTokenReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @static
                     * @param {trpc.qwallet.regbind.GetFaceTokenReq} message GetFaceTokenReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetFaceTokenReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            object.reserved = "";
                        if (message.reserved != null && message.hasOwnProperty("reserved"))
                            object.reserved = message.reserved;
                        return object;
                    };
    
                    /**
                     * Converts this GetFaceTokenReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetFaceTokenReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetFaceTokenReq
                     * @function getTypeUrl
                     * @memberof trpc.qwallet.regbind.GetFaceTokenReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetFaceTokenReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qwallet.regbind.GetFaceTokenReq";
                    };
    
                    return GetFaceTokenReq;
                })();
    
                regbind.GetFaceTokenRsp = (function() {
    
                    /**
                     * Properties of a GetFaceTokenRsp.
                     * @memberof trpc.qwallet.regbind
                     * @interface IGetFaceTokenRsp
                     * @property {string|null} [tokenId] GetFaceTokenRsp tokenId
                     * @property {string|null} [channelInfo] GetFaceTokenRsp channelInfo
                     */
    
                    /**
                     * Constructs a new GetFaceTokenRsp.
                     * @memberof trpc.qwallet.regbind
                     * @classdesc Represents a GetFaceTokenRsp.
                     * @implements IGetFaceTokenRsp
                     * @constructor
                     * @param {trpc.qwallet.regbind.IGetFaceTokenRsp=} [properties] Properties to set
                     */
                    function GetFaceTokenRsp(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetFaceTokenRsp tokenId.
                     * @member {string} tokenId
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @instance
                     */
                    GetFaceTokenRsp.prototype.tokenId = "";
    
                    /**
                     * GetFaceTokenRsp channelInfo.
                     * @member {string} channelInfo
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @instance
                     */
                    GetFaceTokenRsp.prototype.channelInfo = "";
    
                    /**
                     * Creates a new GetFaceTokenRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @static
                     * @param {trpc.qwallet.regbind.IGetFaceTokenRsp=} [properties] Properties to set
                     * @returns {trpc.qwallet.regbind.GetFaceTokenRsp} GetFaceTokenRsp instance
                     */
                    GetFaceTokenRsp.create = function create(properties) {
                        return new GetFaceTokenRsp(properties);
                    };
    
                    /**
                     * Encodes the specified GetFaceTokenRsp message. Does not implicitly {@link trpc.qwallet.regbind.GetFaceTokenRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @static
                     * @param {trpc.qwallet.regbind.IGetFaceTokenRsp} message GetFaceTokenRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetFaceTokenRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.tokenId != null && Object.hasOwnProperty.call(message, "tokenId"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.tokenId);
                        if (message.channelInfo != null && Object.hasOwnProperty.call(message, "channelInfo"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.channelInfo);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetFaceTokenRsp message, length delimited. Does not implicitly {@link trpc.qwallet.regbind.GetFaceTokenRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @static
                     * @param {trpc.qwallet.regbind.IGetFaceTokenRsp} message GetFaceTokenRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetFaceTokenRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetFaceTokenRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qwallet.regbind.GetFaceTokenRsp} GetFaceTokenRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetFaceTokenRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qwallet.regbind.GetFaceTokenRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.tokenId = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.channelInfo = reader.string();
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
                     * Decodes a GetFaceTokenRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qwallet.regbind.GetFaceTokenRsp} GetFaceTokenRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetFaceTokenRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetFaceTokenRsp message.
                     * @function verify
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetFaceTokenRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.tokenId != null && message.hasOwnProperty("tokenId"))
                            if (!$util.isString(message.tokenId))
                                return "tokenId: string expected";
                        if (message.channelInfo != null && message.hasOwnProperty("channelInfo"))
                            if (!$util.isString(message.channelInfo))
                                return "channelInfo: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a GetFaceTokenRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qwallet.regbind.GetFaceTokenRsp} GetFaceTokenRsp
                     */
                    GetFaceTokenRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qwallet.regbind.GetFaceTokenRsp)
                            return object;
                        var message = new $root.trpc.qwallet.regbind.GetFaceTokenRsp();
                        if (object.tokenId != null)
                            message.tokenId = String(object.tokenId);
                        if (object.channelInfo != null)
                            message.channelInfo = String(object.channelInfo);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetFaceTokenRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @static
                     * @param {trpc.qwallet.regbind.GetFaceTokenRsp} message GetFaceTokenRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetFaceTokenRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.tokenId = "";
                            object.channelInfo = "";
                        }
                        if (message.tokenId != null && message.hasOwnProperty("tokenId"))
                            object.tokenId = message.tokenId;
                        if (message.channelInfo != null && message.hasOwnProperty("channelInfo"))
                            object.channelInfo = message.channelInfo;
                        return object;
                    };
    
                    /**
                     * Converts this GetFaceTokenRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetFaceTokenRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetFaceTokenRsp
                     * @function getTypeUrl
                     * @memberof trpc.qwallet.regbind.GetFaceTokenRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetFaceTokenRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qwallet.regbind.GetFaceTokenRsp";
                    };
    
                    return GetFaceTokenRsp;
                })();
    
                return regbind;
            })();
    
            return qwallet;
        })();
    
        trpc.qqhb = (function() {
    
            /**
             * Namespace qqhb.
             * @memberof trpc
             * @namespace
             */
            var qqhb = {};
    
            qqhb.access = (function() {
    
                /**
                 * Namespace access.
                 * @memberof trpc.qqhb
                 * @namespace
                 */
                var access = {};
    
                access.MqqHbTrpc = (function() {
    
                    /**
                     * Constructs a new MqqHbTrpc service.
                     * @memberof trpc.qqhb.access
                     * @classdesc Represents a MqqHbTrpc
                     * @extends $protobuf.rpc.Service
                     * @constructor
                     * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
                     * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
                     * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
                     */
                    function MqqHbTrpc(rpcImpl, requestDelimited, responseDelimited) {
                        $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
                    }
    
                    (MqqHbTrpc.prototype = Object.create($protobuf.rpc.Service.prototype)).constructor = MqqHbTrpc;
    
                    /**
                     * Creates new MqqHbTrpc service using the specified rpc implementation.
                     * @function create
                     * @memberof trpc.qqhb.access.MqqHbTrpc
                     * @static
                     * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
                     * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
                     * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
                     * @returns {MqqHbTrpc} RPC service. Useful where requests and/or responses are streamed.
                     */
                    MqqHbTrpc.create = function create(rpcImpl, requestDelimited, responseDelimited) {
                        return new this(rpcImpl, requestDelimited, responseDelimited);
                    };
    
                    /**
                     * Callback as used by {@link trpc.qqhb.access.MqqHbTrpc#hBPreGrab}.
                     * @memberof trpc.qqhb.access.MqqHbTrpc
                     * @typedef HBPreGrabCallback
                     * @type {function}
                     * @param {Error|null} error Error, if any
                     * @param {trpc.qqhb.access.HBPreGrabRsp} [response] HBPreGrabRsp
                     */
    
                    /**
                     * Calls HBPreGrab.
                     * @function hBPreGrab
                     * @memberof trpc.qqhb.access.MqqHbTrpc
                     * @instance
                     * @param {trpc.qqhb.access.IHBPreGrabReq} request HBPreGrabReq message or plain object
                     * @param {trpc.qqhb.access.MqqHbTrpc.HBPreGrabCallback} callback Node-style callback called with the error, if any, and HBPreGrabRsp
                     * @returns {undefined}
                     * @variation 1
                     */
                    Object.defineProperty(MqqHbTrpc.prototype.hBPreGrab = function hBPreGrab(request, callback) {
                        return this.rpcCall(hBPreGrab, $root.trpc.qqhb.access.HBPreGrabReq, $root.trpc.qqhb.access.HBPreGrabRsp, request, callback);
                    }, "name", { value: "HBPreGrab" });
    
                    /**
                     * Calls HBPreGrab.
                     * @function hBPreGrab
                     * @memberof trpc.qqhb.access.MqqHbTrpc
                     * @instance
                     * @param {trpc.qqhb.access.IHBPreGrabReq} request HBPreGrabReq message or plain object
                     * @returns {Promise<trpc.qqhb.access.HBPreGrabRsp>} Promise
                     * @variation 2
                     */
    
                    /**
                     * Callback as used by {@link trpc.qqhb.access.MqqHbTrpc#hBGrab}.
                     * @memberof trpc.qqhb.access.MqqHbTrpc
                     * @typedef HBGrabCallback
                     * @type {function}
                     * @param {Error|null} error Error, if any
                     * @param {trpc.qqhb.access.HBGrabRsp} [response] HBGrabRsp
                     */
    
                    /**
                     * Calls HBGrab.
                     * @function hBGrab
                     * @memberof trpc.qqhb.access.MqqHbTrpc
                     * @instance
                     * @param {trpc.qqhb.access.IHBGrabReq} request HBGrabReq message or plain object
                     * @param {trpc.qqhb.access.MqqHbTrpc.HBGrabCallback} callback Node-style callback called with the error, if any, and HBGrabRsp
                     * @returns {undefined}
                     * @variation 1
                     */
                    Object.defineProperty(MqqHbTrpc.prototype.hBGrab = function hBGrab(request, callback) {
                        return this.rpcCall(hBGrab, $root.trpc.qqhb.access.HBGrabReq, $root.trpc.qqhb.access.HBGrabRsp, request, callback);
                    }, "name", { value: "HBGrab" });
    
                    /**
                     * Calls HBGrab.
                     * @function hBGrab
                     * @memberof trpc.qqhb.access.MqqHbTrpc
                     * @instance
                     * @param {trpc.qqhb.access.IHBGrabReq} request HBGrabReq message or plain object
                     * @returns {Promise<trpc.qqhb.access.HBGrabRsp>} Promise
                     * @variation 2
                     */
    
                    return MqqHbTrpc;
                })();
    
                access.HBPreGrabReq = (function() {
    
                    /**
                     * Properties of a HBPreGrabReq.
                     * @memberof trpc.qqhb.access
                     * @interface IHBPreGrabReq
                     * @property {string|null} [listid] HBPreGrabReq listid
                     * @property {trpc.qqhb.access.AIOType|null} [groupType] HBPreGrabReq groupType
                     * @property {string|null} [groupid] HBPreGrabReq groupid
                     * @property {trpc.qqhb.access.IGuildID|null} [guild] HBPreGrabReq guild
                     * @property {trpc.qqhb.access.IAuth|null} [auth] HBPreGrabReq auth
                     */
    
                    /**
                     * Constructs a new HBPreGrabReq.
                     * @memberof trpc.qqhb.access
                     * @classdesc Represents a HBPreGrabReq.
                     * @implements IHBPreGrabReq
                     * @constructor
                     * @param {trpc.qqhb.access.IHBPreGrabReq=} [properties] Properties to set
                     */
                    function HBPreGrabReq(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * HBPreGrabReq listid.
                     * @member {string} listid
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @instance
                     */
                    HBPreGrabReq.prototype.listid = "";
    
                    /**
                     * HBPreGrabReq groupType.
                     * @member {trpc.qqhb.access.AIOType} groupType
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @instance
                     */
                    HBPreGrabReq.prototype.groupType = 0;
    
                    /**
                     * HBPreGrabReq groupid.
                     * @member {string} groupid
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @instance
                     */
                    HBPreGrabReq.prototype.groupid = "";
    
                    /**
                     * HBPreGrabReq guild.
                     * @member {trpc.qqhb.access.IGuildID|null|undefined} guild
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @instance
                     */
                    HBPreGrabReq.prototype.guild = null;
    
                    /**
                     * HBPreGrabReq auth.
                     * @member {trpc.qqhb.access.IAuth|null|undefined} auth
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @instance
                     */
                    HBPreGrabReq.prototype.auth = null;
    
                    /**
                     * Creates a new HBPreGrabReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @static
                     * @param {trpc.qqhb.access.IHBPreGrabReq=} [properties] Properties to set
                     * @returns {trpc.qqhb.access.HBPreGrabReq} HBPreGrabReq instance
                     */
                    HBPreGrabReq.create = function create(properties) {
                        return new HBPreGrabReq(properties);
                    };
    
                    /**
                     * Encodes the specified HBPreGrabReq message. Does not implicitly {@link trpc.qqhb.access.HBPreGrabReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @static
                     * @param {trpc.qqhb.access.IHBPreGrabReq} message HBPreGrabReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBPreGrabReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.listid != null && Object.hasOwnProperty.call(message, "listid"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.listid);
                        if (message.groupType != null && Object.hasOwnProperty.call(message, "groupType"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.groupType);
                        if (message.groupid != null && Object.hasOwnProperty.call(message, "groupid"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.groupid);
                        if (message.guild != null && Object.hasOwnProperty.call(message, "guild"))
                            $root.trpc.qqhb.access.GuildID.encode(message.guild, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
                        if (message.auth != null && Object.hasOwnProperty.call(message, "auth"))
                            $root.trpc.qqhb.access.Auth.encode(message.auth, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified HBPreGrabReq message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBPreGrabReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @static
                     * @param {trpc.qqhb.access.IHBPreGrabReq} message HBPreGrabReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBPreGrabReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a HBPreGrabReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qqhb.access.HBPreGrabReq} HBPreGrabReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBPreGrabReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qqhb.access.HBPreGrabReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.listid = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.groupType = reader.int32();
                                    break;
                                }
                            case 3: {
                                    message.groupid = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.guild = $root.trpc.qqhb.access.GuildID.decode(reader, reader.uint32());
                                    break;
                                }
                            case 5: {
                                    message.auth = $root.trpc.qqhb.access.Auth.decode(reader, reader.uint32());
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
                     * Decodes a HBPreGrabReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qqhb.access.HBPreGrabReq} HBPreGrabReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBPreGrabReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a HBPreGrabReq message.
                     * @function verify
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    HBPreGrabReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.listid != null && message.hasOwnProperty("listid"))
                            if (!$util.isString(message.listid))
                                return "listid: string expected";
                        if (message.groupType != null && message.hasOwnProperty("groupType"))
                            switch (message.groupType) {
                            default:
                                return "groupType: enum value expected";
                            case 0:
                            case 1:
                            case 11:
                                break;
                            }
                        if (message.groupid != null && message.hasOwnProperty("groupid"))
                            if (!$util.isString(message.groupid))
                                return "groupid: string expected";
                        if (message.guild != null && message.hasOwnProperty("guild")) {
                            var error = $root.trpc.qqhb.access.GuildID.verify(message.guild);
                            if (error)
                                return "guild." + error;
                        }
                        if (message.auth != null && message.hasOwnProperty("auth")) {
                            var error = $root.trpc.qqhb.access.Auth.verify(message.auth);
                            if (error)
                                return "auth." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a HBPreGrabReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qqhb.access.HBPreGrabReq} HBPreGrabReq
                     */
                    HBPreGrabReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qqhb.access.HBPreGrabReq)
                            return object;
                        var message = new $root.trpc.qqhb.access.HBPreGrabReq();
                        if (object.listid != null)
                            message.listid = String(object.listid);
                        switch (object.groupType) {
                        default:
                            if (typeof object.groupType === "number") {
                                message.groupType = object.groupType;
                                break;
                            }
                            break;
                        case "UIN":
                        case 0:
                            message.groupType = 0;
                            break;
                        case "GROUP":
                        case 1:
                            message.groupType = 1;
                            break;
                        case "GUILD":
                        case 11:
                            message.groupType = 11;
                            break;
                        }
                        if (object.groupid != null)
                            message.groupid = String(object.groupid);
                        if (object.guild != null) {
                            if (typeof object.guild !== "object")
                                throw TypeError(".trpc.qqhb.access.HBPreGrabReq.guild: object expected");
                            message.guild = $root.trpc.qqhb.access.GuildID.fromObject(object.guild);
                        }
                        if (object.auth != null) {
                            if (typeof object.auth !== "object")
                                throw TypeError(".trpc.qqhb.access.HBPreGrabReq.auth: object expected");
                            message.auth = $root.trpc.qqhb.access.Auth.fromObject(object.auth);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a HBPreGrabReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @static
                     * @param {trpc.qqhb.access.HBPreGrabReq} message HBPreGrabReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    HBPreGrabReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.listid = "";
                            object.groupType = options.enums === String ? "UIN" : 0;
                            object.groupid = "";
                            object.guild = null;
                            object.auth = null;
                        }
                        if (message.listid != null && message.hasOwnProperty("listid"))
                            object.listid = message.listid;
                        if (message.groupType != null && message.hasOwnProperty("groupType"))
                            object.groupType = options.enums === String ? $root.trpc.qqhb.access.AIOType[message.groupType] === undefined ? message.groupType : $root.trpc.qqhb.access.AIOType[message.groupType] : message.groupType;
                        if (message.groupid != null && message.hasOwnProperty("groupid"))
                            object.groupid = message.groupid;
                        if (message.guild != null && message.hasOwnProperty("guild"))
                            object.guild = $root.trpc.qqhb.access.GuildID.toObject(message.guild, options);
                        if (message.auth != null && message.hasOwnProperty("auth"))
                            object.auth = $root.trpc.qqhb.access.Auth.toObject(message.auth, options);
                        return object;
                    };
    
                    /**
                     * Converts this HBPreGrabReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    HBPreGrabReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for HBPreGrabReq
                     * @function getTypeUrl
                     * @memberof trpc.qqhb.access.HBPreGrabReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    HBPreGrabReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qqhb.access.HBPreGrabReq";
                    };
    
                    return HBPreGrabReq;
                })();
    
                access.HBPreGrabRsp = (function() {
    
                    /**
                     * Properties of a HBPreGrabRsp.
                     * @memberof trpc.qqhb.access
                     * @interface IHBPreGrabRsp
                     * @property {trpc.qqhb.access.EnvState|null} [state] HBPreGrabRsp state
                     * @property {string|null} [preGrapToken] HBPreGrabRsp preGrapToken
                     * @property {trpc.qqhb.access.IHBGrabDetail|null} [sendObject] HBPreGrabRsp sendObject
                     */
    
                    /**
                     * Constructs a new HBPreGrabRsp.
                     * @memberof trpc.qqhb.access
                     * @classdesc Represents a HBPreGrabRsp.
                     * @implements IHBPreGrabRsp
                     * @constructor
                     * @param {trpc.qqhb.access.IHBPreGrabRsp=} [properties] Properties to set
                     */
                    function HBPreGrabRsp(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * HBPreGrabRsp state.
                     * @member {trpc.qqhb.access.EnvState} state
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @instance
                     */
                    HBPreGrabRsp.prototype.state = 0;
    
                    /**
                     * HBPreGrabRsp preGrapToken.
                     * @member {string} preGrapToken
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @instance
                     */
                    HBPreGrabRsp.prototype.preGrapToken = "";
    
                    /**
                     * HBPreGrabRsp sendObject.
                     * @member {trpc.qqhb.access.IHBGrabDetail|null|undefined} sendObject
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @instance
                     */
                    HBPreGrabRsp.prototype.sendObject = null;
    
                    /**
                     * Creates a new HBPreGrabRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @static
                     * @param {trpc.qqhb.access.IHBPreGrabRsp=} [properties] Properties to set
                     * @returns {trpc.qqhb.access.HBPreGrabRsp} HBPreGrabRsp instance
                     */
                    HBPreGrabRsp.create = function create(properties) {
                        return new HBPreGrabRsp(properties);
                    };
    
                    /**
                     * Encodes the specified HBPreGrabRsp message. Does not implicitly {@link trpc.qqhb.access.HBPreGrabRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @static
                     * @param {trpc.qqhb.access.IHBPreGrabRsp} message HBPreGrabRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBPreGrabRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.state != null && Object.hasOwnProperty.call(message, "state"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.state);
                        if (message.preGrapToken != null && Object.hasOwnProperty.call(message, "preGrapToken"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.preGrapToken);
                        if (message.sendObject != null && Object.hasOwnProperty.call(message, "sendObject"))
                            $root.trpc.qqhb.access.HBGrabDetail.encode(message.sendObject, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified HBPreGrabRsp message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBPreGrabRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @static
                     * @param {trpc.qqhb.access.IHBPreGrabRsp} message HBPreGrabRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBPreGrabRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a HBPreGrabRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qqhb.access.HBPreGrabRsp} HBPreGrabRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBPreGrabRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qqhb.access.HBPreGrabRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.state = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.preGrapToken = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.sendObject = $root.trpc.qqhb.access.HBGrabDetail.decode(reader, reader.uint32());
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
                     * Decodes a HBPreGrabRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qqhb.access.HBPreGrabRsp} HBPreGrabRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBPreGrabRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a HBPreGrabRsp message.
                     * @function verify
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    HBPreGrabRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.state != null && message.hasOwnProperty("state"))
                            switch (message.state) {
                            default:
                                return "state: enum value expected";
                            case 0:
                            case 1:
                            case 2:
                            case 3:
                            case 4:
                            case 5:
                            case 6:
                            case 7:
                            case 8:
                            case 9:
                            case 10:
                            case 11:
                            case 12:
                            case 13:
                            case 14:
                            case 15:
                            case 16:
                                break;
                            }
                        if (message.preGrapToken != null && message.hasOwnProperty("preGrapToken"))
                            if (!$util.isString(message.preGrapToken))
                                return "preGrapToken: string expected";
                        if (message.sendObject != null && message.hasOwnProperty("sendObject")) {
                            var error = $root.trpc.qqhb.access.HBGrabDetail.verify(message.sendObject);
                            if (error)
                                return "sendObject." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a HBPreGrabRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qqhb.access.HBPreGrabRsp} HBPreGrabRsp
                     */
                    HBPreGrabRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qqhb.access.HBPreGrabRsp)
                            return object;
                        var message = new $root.trpc.qqhb.access.HBPreGrabRsp();
                        switch (object.state) {
                        default:
                            if (typeof object.state === "number") {
                                message.state = object.state;
                                break;
                            }
                            break;
                        case "NORMAL_RECV":
                        case 0:
                            message.state = 0;
                            break;
                        case "HAVE_RECV":
                        case 1:
                            message.state = 1;
                            break;
                        case "ALL_RECV":
                        case 2:
                            message.state = 2;
                            break;
                        case "EXPIRE":
                        case 3:
                            message.state = 3;
                            break;
                        case "NO_AUTH":
                        case 4:
                            message.state = 4;
                            break;
                        case "BRIEF_FULL":
                        case 5:
                            message.state = 5;
                            break;
                        case "SELF_CANNOT":
                        case 6:
                            message.state = 6;
                            break;
                        case "NO_CFT_USER":
                        case 7:
                            message.state = 7;
                            break;
                        case "UN_GRAP":
                        case 8:
                            message.state = 8;
                            break;
                        case "DATE_OVERDUE":
                        case 9:
                            message.state = 9;
                            break;
                        case "HAVE_RECV_POP":
                        case 10:
                            message.state = 10;
                            break;
                        case "CAN_RECV":
                        case 11:
                            message.state = 11;
                            break;
                        case "IDIOM_DISMATCH":
                        case 12:
                            message.state = 12;
                            break;
                        case "IDIOM_REPEAT":
                        case 13:
                            message.state = 13;
                            break;
                        case "POEM_END":
                        case 14:
                            message.state = 14;
                            break;
                        case "RAREWORD_FAIL":
                        case 15:
                            message.state = 15;
                            break;
                        case "HBCAN_OPEN":
                        case 16:
                            message.state = 16;
                            break;
                        }
                        if (object.preGrapToken != null)
                            message.preGrapToken = String(object.preGrapToken);
                        if (object.sendObject != null) {
                            if (typeof object.sendObject !== "object")
                                throw TypeError(".trpc.qqhb.access.HBPreGrabRsp.sendObject: object expected");
                            message.sendObject = $root.trpc.qqhb.access.HBGrabDetail.fromObject(object.sendObject);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a HBPreGrabRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @static
                     * @param {trpc.qqhb.access.HBPreGrabRsp} message HBPreGrabRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    HBPreGrabRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.state = options.enums === String ? "NORMAL_RECV" : 0;
                            object.preGrapToken = "";
                            object.sendObject = null;
                        }
                        if (message.state != null && message.hasOwnProperty("state"))
                            object.state = options.enums === String ? $root.trpc.qqhb.access.EnvState[message.state] === undefined ? message.state : $root.trpc.qqhb.access.EnvState[message.state] : message.state;
                        if (message.preGrapToken != null && message.hasOwnProperty("preGrapToken"))
                            object.preGrapToken = message.preGrapToken;
                        if (message.sendObject != null && message.hasOwnProperty("sendObject"))
                            object.sendObject = $root.trpc.qqhb.access.HBGrabDetail.toObject(message.sendObject, options);
                        return object;
                    };
    
                    /**
                     * Converts this HBPreGrabRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    HBPreGrabRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for HBPreGrabRsp
                     * @function getTypeUrl
                     * @memberof trpc.qqhb.access.HBPreGrabRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    HBPreGrabRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qqhb.access.HBPreGrabRsp";
                    };
    
                    return HBPreGrabRsp;
                })();
    
                access.HBGrabReq = (function() {
    
                    /**
                     * Properties of a HBGrabReq.
                     * @memberof trpc.qqhb.access
                     * @interface IHBGrabReq
                     * @property {string|null} [listid] HBGrabReq listid
                     * @property {trpc.qqhb.access.AIOType|null} [groupType] HBGrabReq groupType
                     * @property {string|null} [groupid] HBGrabReq groupid
                     * @property {trpc.qqhb.access.IGuildID|null} [guild] HBGrabReq guild
                     * @property {string|null} [name] HBGrabReq name
                     * @property {string|null} [laterFill] HBGrabReq laterFill
                     * @property {trpc.qqhb.access.OrderChannel|null} [channel] HBGrabReq channel
                     * @property {trpc.qqhb.access.IMsg|null} [msg] HBGrabReq msg
                     * @property {string|null} [answer] HBGrabReq answer
                     * @property {trpc.qqhb.access.HbFromType|null} [hbFrom] HBGrabReq hbFrom
                     * @property {string|null} [preGrabToken] HBGrabReq preGrabToken
                     * @property {trpc.qqhb.access.IAuth|null} [auth] HBGrabReq auth
                     * @property {trpc.qqhb.access.PayFlag|null} [payFlag] HBGrabReq payFlag
                     * @property {string|null} [sendUin] HBGrabReq sendUin
                     */
    
                    /**
                     * Constructs a new HBGrabReq.
                     * @memberof trpc.qqhb.access
                     * @classdesc Represents a HBGrabReq.
                     * @implements IHBGrabReq
                     * @constructor
                     * @param {trpc.qqhb.access.IHBGrabReq=} [properties] Properties to set
                     */
                    function HBGrabReq(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * HBGrabReq listid.
                     * @member {string} listid
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.listid = "";
    
                    /**
                     * HBGrabReq groupType.
                     * @member {trpc.qqhb.access.AIOType} groupType
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.groupType = 0;
    
                    /**
                     * HBGrabReq groupid.
                     * @member {string} groupid
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.groupid = "";
    
                    /**
                     * HBGrabReq guild.
                     * @member {trpc.qqhb.access.IGuildID|null|undefined} guild
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.guild = null;
    
                    /**
                     * HBGrabReq name.
                     * @member {string} name
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.name = "";
    
                    /**
                     * HBGrabReq laterFill.
                     * @member {string} laterFill
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.laterFill = "";
    
                    /**
                     * HBGrabReq channel.
                     * @member {trpc.qqhb.access.OrderChannel} channel
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.channel = 0;
    
                    /**
                     * HBGrabReq msg.
                     * @member {trpc.qqhb.access.IMsg|null|undefined} msg
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.msg = null;
    
                    /**
                     * HBGrabReq answer.
                     * @member {string} answer
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.answer = "";
    
                    /**
                     * HBGrabReq hbFrom.
                     * @member {trpc.qqhb.access.HbFromType} hbFrom
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.hbFrom = 0;
    
                    /**
                     * HBGrabReq preGrabToken.
                     * @member {string} preGrabToken
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.preGrabToken = "";
    
                    /**
                     * HBGrabReq auth.
                     * @member {trpc.qqhb.access.IAuth|null|undefined} auth
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.auth = null;
    
                    /**
                     * HBGrabReq payFlag.
                     * @member {trpc.qqhb.access.PayFlag} payFlag
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.payFlag = 0;
    
                    /**
                     * HBGrabReq sendUin.
                     * @member {string} sendUin
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     */
                    HBGrabReq.prototype.sendUin = "";
    
                    /**
                     * Creates a new HBGrabReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @static
                     * @param {trpc.qqhb.access.IHBGrabReq=} [properties] Properties to set
                     * @returns {trpc.qqhb.access.HBGrabReq} HBGrabReq instance
                     */
                    HBGrabReq.create = function create(properties) {
                        return new HBGrabReq(properties);
                    };
    
                    /**
                     * Encodes the specified HBGrabReq message. Does not implicitly {@link trpc.qqhb.access.HBGrabReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @static
                     * @param {trpc.qqhb.access.IHBGrabReq} message HBGrabReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBGrabReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.listid != null && Object.hasOwnProperty.call(message, "listid"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.listid);
                        if (message.groupType != null && Object.hasOwnProperty.call(message, "groupType"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.groupType);
                        if (message.groupid != null && Object.hasOwnProperty.call(message, "groupid"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.groupid);
                        if (message.guild != null && Object.hasOwnProperty.call(message, "guild"))
                            $root.trpc.qqhb.access.GuildID.encode(message.guild, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
                        if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                            writer.uint32(/* id 5, wireType 2 =*/42).string(message.name);
                        if (message.laterFill != null && Object.hasOwnProperty.call(message, "laterFill"))
                            writer.uint32(/* id 6, wireType 2 =*/50).string(message.laterFill);
                        if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                            writer.uint32(/* id 7, wireType 0 =*/56).int32(message.channel);
                        if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                            $root.trpc.qqhb.access.Msg.encode(message.msg, writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
                        if (message.answer != null && Object.hasOwnProperty.call(message, "answer"))
                            writer.uint32(/* id 9, wireType 2 =*/74).string(message.answer);
                        if (message.hbFrom != null && Object.hasOwnProperty.call(message, "hbFrom"))
                            writer.uint32(/* id 10, wireType 0 =*/80).int32(message.hbFrom);
                        if (message.preGrabToken != null && Object.hasOwnProperty.call(message, "preGrabToken"))
                            writer.uint32(/* id 11, wireType 2 =*/90).string(message.preGrabToken);
                        if (message.auth != null && Object.hasOwnProperty.call(message, "auth"))
                            $root.trpc.qqhb.access.Auth.encode(message.auth, writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
                        if (message.payFlag != null && Object.hasOwnProperty.call(message, "payFlag"))
                            writer.uint32(/* id 13, wireType 0 =*/104).int32(message.payFlag);
                        if (message.sendUin != null && Object.hasOwnProperty.call(message, "sendUin"))
                            writer.uint32(/* id 14, wireType 2 =*/114).string(message.sendUin);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified HBGrabReq message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBGrabReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @static
                     * @param {trpc.qqhb.access.IHBGrabReq} message HBGrabReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBGrabReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a HBGrabReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qqhb.access.HBGrabReq} HBGrabReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBGrabReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qqhb.access.HBGrabReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.listid = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.groupType = reader.int32();
                                    break;
                                }
                            case 3: {
                                    message.groupid = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.guild = $root.trpc.qqhb.access.GuildID.decode(reader, reader.uint32());
                                    break;
                                }
                            case 5: {
                                    message.name = reader.string();
                                    break;
                                }
                            case 6: {
                                    message.laterFill = reader.string();
                                    break;
                                }
                            case 7: {
                                    message.channel = reader.int32();
                                    break;
                                }
                            case 8: {
                                    message.msg = $root.trpc.qqhb.access.Msg.decode(reader, reader.uint32());
                                    break;
                                }
                            case 9: {
                                    message.answer = reader.string();
                                    break;
                                }
                            case 10: {
                                    message.hbFrom = reader.int32();
                                    break;
                                }
                            case 11: {
                                    message.preGrabToken = reader.string();
                                    break;
                                }
                            case 12: {
                                    message.auth = $root.trpc.qqhb.access.Auth.decode(reader, reader.uint32());
                                    break;
                                }
                            case 13: {
                                    message.payFlag = reader.int32();
                                    break;
                                }
                            case 14: {
                                    message.sendUin = reader.string();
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
                     * Decodes a HBGrabReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qqhb.access.HBGrabReq} HBGrabReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBGrabReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a HBGrabReq message.
                     * @function verify
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    HBGrabReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.listid != null && message.hasOwnProperty("listid"))
                            if (!$util.isString(message.listid))
                                return "listid: string expected";
                        if (message.groupType != null && message.hasOwnProperty("groupType"))
                            switch (message.groupType) {
                            default:
                                return "groupType: enum value expected";
                            case 0:
                            case 1:
                            case 11:
                                break;
                            }
                        if (message.groupid != null && message.hasOwnProperty("groupid"))
                            if (!$util.isString(message.groupid))
                                return "groupid: string expected";
                        if (message.guild != null && message.hasOwnProperty("guild")) {
                            var error = $root.trpc.qqhb.access.GuildID.verify(message.guild);
                            if (error)
                                return "guild." + error;
                        }
                        if (message.name != null && message.hasOwnProperty("name"))
                            if (!$util.isString(message.name))
                                return "name: string expected";
                        if (message.laterFill != null && message.hasOwnProperty("laterFill"))
                            if (!$util.isString(message.laterFill))
                                return "laterFill: string expected";
                        if (message.channel != null && message.hasOwnProperty("channel"))
                            switch (message.channel) {
                            default:
                                return "channel: enum value expected";
                            case 0:
                            case 1:
                            case 2:
                            case 4:
                            case 5:
                            case 6:
                            case 8:
                            case 16:
                            case 32:
                            case 64:
                            case 128:
                            case 256:
                            case 512:
                            case 1024:
                            case 2048:
                            case 4096:
                            case 8192:
                            case 16384:
                            case 32768:
                            case 65536:
                            case 131072:
                            case 262144:
                            case 524288:
                            case 1000001:
                            case 1000002:
                            case 1000003:
                            case 1000004:
                            case 1000005:
                            case 2000000:
                                break;
                            }
                        if (message.msg != null && message.hasOwnProperty("msg")) {
                            var error = $root.trpc.qqhb.access.Msg.verify(message.msg);
                            if (error)
                                return "msg." + error;
                        }
                        if (message.answer != null && message.hasOwnProperty("answer"))
                            if (!$util.isString(message.answer))
                                return "answer: string expected";
                        if (message.hbFrom != null && message.hasOwnProperty("hbFrom"))
                            switch (message.hbFrom) {
                            default:
                                return "hbFrom: enum value expected";
                            case 0:
                            case 1:
                            case 2:
                            case 100:
                                break;
                            }
                        if (message.preGrabToken != null && message.hasOwnProperty("preGrabToken"))
                            if (!$util.isString(message.preGrabToken))
                                return "preGrabToken: string expected";
                        if (message.auth != null && message.hasOwnProperty("auth")) {
                            var error = $root.trpc.qqhb.access.Auth.verify(message.auth);
                            if (error)
                                return "auth." + error;
                        }
                        if (message.payFlag != null && message.hasOwnProperty("payFlag"))
                            switch (message.payFlag) {
                            default:
                                return "payFlag: enum value expected";
                            case 0:
                            case 1:
                                break;
                            }
                        if (message.sendUin != null && message.hasOwnProperty("sendUin"))
                            if (!$util.isString(message.sendUin))
                                return "sendUin: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a HBGrabReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qqhb.access.HBGrabReq} HBGrabReq
                     */
                    HBGrabReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qqhb.access.HBGrabReq)
                            return object;
                        var message = new $root.trpc.qqhb.access.HBGrabReq();
                        if (object.listid != null)
                            message.listid = String(object.listid);
                        switch (object.groupType) {
                        default:
                            if (typeof object.groupType === "number") {
                                message.groupType = object.groupType;
                                break;
                            }
                            break;
                        case "UIN":
                        case 0:
                            message.groupType = 0;
                            break;
                        case "GROUP":
                        case 1:
                            message.groupType = 1;
                            break;
                        case "GUILD":
                        case 11:
                            message.groupType = 11;
                            break;
                        }
                        if (object.groupid != null)
                            message.groupid = String(object.groupid);
                        if (object.guild != null) {
                            if (typeof object.guild !== "object")
                                throw TypeError(".trpc.qqhb.access.HBGrabReq.guild: object expected");
                            message.guild = $root.trpc.qqhb.access.GuildID.fromObject(object.guild);
                        }
                        if (object.name != null)
                            message.name = String(object.name);
                        if (object.laterFill != null)
                            message.laterFill = String(object.laterFill);
                        switch (object.channel) {
                        default:
                            if (typeof object.channel === "number") {
                                message.channel = object.channel;
                                break;
                            }
                            break;
                        case "UNKNOWN":
                        case 0:
                            message.channel = 0;
                            break;
                        case "PERSONAL":
                        case 1:
                            message.channel = 1;
                            break;
                        case "MECHANT":
                        case 2:
                            message.channel = 2;
                            break;
                        case "QIYE":
                        case 4:
                            message.channel = 4;
                            break;
                        case "NAMELESS":
                        case 5:
                            message.channel = 5;
                            break;
                        case "PASSWORD":
                        case 6:
                            message.channel = 6;
                            break;
                        case "VIP":
                        case 8:
                            message.channel = 8;
                            break;
                        case "NONAME":
                        case 16:
                            message.channel = 16;
                            break;
                        case "PASSWD":
                        case 32:
                            message.channel = 32;
                            break;
                        case "REDHELPER":
                        case 64:
                            message.channel = 64;
                            break;
                        case "FEED_REWORD":
                        case 128:
                            message.channel = 128;
                            break;
                        case "BIGV_REWORD":
                        case 256:
                            message.channel = 256;
                            break;
                        case "FEED_VISTOR":
                        case 512:
                            message.channel = 512;
                            break;
                        case "DIRECTION":
                        case 1024:
                            message.channel = 1024;
                            break;
                        case "F2F_QRCODE":
                        case 2048:
                            message.channel = 2048;
                            break;
                        case "LBS":
                        case 4096:
                            message.channel = 4096;
                            break;
                        case "CHAT":
                        case 8192:
                            message.channel = 8192;
                            break;
                        case "VIDEO_CHAT":
                        case 16384:
                            message.channel = 16384;
                            break;
                        case "VIDEO_REWORD":
                        case 32768:
                            message.channel = 32768;
                            break;
                        case "PASSWD_VOICE":
                        case 65536:
                            message.channel = 65536;
                            break;
                        case "PASSWD_SONG":
                        case 131072:
                            message.channel = 131072;
                            break;
                        case "EMOTICON":
                        case 262144:
                            message.channel = 262144;
                            break;
                        case "IDIOM":
                        case 524288:
                            message.channel = 524288;
                            break;
                        case "DRAW":
                        case 1000001:
                            message.channel = 1000001;
                            break;
                        case "KUAKUA":
                        case 1000002:
                            message.channel = 1000002;
                            break;
                        case "RAREWORD":
                        case 1000003:
                            message.channel = 1000003;
                            break;
                        case "BIRTHDAY":
                        case 1000004:
                            message.channel = 1000004;
                            break;
                        case "FESTIVAL":
                        case 1000005:
                            message.channel = 1000005;
                            break;
                        case "BACK_VIPGIFT":
                        case 2000000:
                            message.channel = 2000000;
                            break;
                        }
                        if (object.msg != null) {
                            if (typeof object.msg !== "object")
                                throw TypeError(".trpc.qqhb.access.HBGrabReq.msg: object expected");
                            message.msg = $root.trpc.qqhb.access.Msg.fromObject(object.msg);
                        }
                        if (object.answer != null)
                            message.answer = String(object.answer);
                        switch (object.hbFrom) {
                        default:
                            if (typeof object.hbFrom === "number") {
                                message.hbFrom = object.hbFrom;
                                break;
                            }
                            break;
                        case "NA":
                        case 0:
                            message.hbFrom = 0;
                            break;
                        case "WZRY":
                        case 1:
                            message.hbFrom = 1;
                            break;
                        case "GAME":
                        case 2:
                            message.hbFrom = 2;
                            break;
                        case "H5":
                        case 100:
                            message.hbFrom = 100;
                            break;
                        }
                        if (object.preGrabToken != null)
                            message.preGrabToken = String(object.preGrabToken);
                        if (object.auth != null) {
                            if (typeof object.auth !== "object")
                                throw TypeError(".trpc.qqhb.access.HBGrabReq.auth: object expected");
                            message.auth = $root.trpc.qqhb.access.Auth.fromObject(object.auth);
                        }
                        switch (object.payFlag) {
                        default:
                            if (typeof object.payFlag === "number") {
                                message.payFlag = object.payFlag;
                                break;
                            }
                            break;
                        case "QQ":
                        case 0:
                            message.payFlag = 0;
                            break;
                        case "WX":
                        case 1:
                            message.payFlag = 1;
                            break;
                        }
                        if (object.sendUin != null)
                            message.sendUin = String(object.sendUin);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a HBGrabReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @static
                     * @param {trpc.qqhb.access.HBGrabReq} message HBGrabReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    HBGrabReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.listid = "";
                            object.groupType = options.enums === String ? "UIN" : 0;
                            object.groupid = "";
                            object.guild = null;
                            object.name = "";
                            object.laterFill = "";
                            object.channel = options.enums === String ? "UNKNOWN" : 0;
                            object.msg = null;
                            object.answer = "";
                            object.hbFrom = options.enums === String ? "NA" : 0;
                            object.preGrabToken = "";
                            object.auth = null;
                            object.payFlag = options.enums === String ? "QQ" : 0;
                            object.sendUin = "";
                        }
                        if (message.listid != null && message.hasOwnProperty("listid"))
                            object.listid = message.listid;
                        if (message.groupType != null && message.hasOwnProperty("groupType"))
                            object.groupType = options.enums === String ? $root.trpc.qqhb.access.AIOType[message.groupType] === undefined ? message.groupType : $root.trpc.qqhb.access.AIOType[message.groupType] : message.groupType;
                        if (message.groupid != null && message.hasOwnProperty("groupid"))
                            object.groupid = message.groupid;
                        if (message.guild != null && message.hasOwnProperty("guild"))
                            object.guild = $root.trpc.qqhb.access.GuildID.toObject(message.guild, options);
                        if (message.name != null && message.hasOwnProperty("name"))
                            object.name = message.name;
                        if (message.laterFill != null && message.hasOwnProperty("laterFill"))
                            object.laterFill = message.laterFill;
                        if (message.channel != null && message.hasOwnProperty("channel"))
                            object.channel = options.enums === String ? $root.trpc.qqhb.access.OrderChannel[message.channel] === undefined ? message.channel : $root.trpc.qqhb.access.OrderChannel[message.channel] : message.channel;
                        if (message.msg != null && message.hasOwnProperty("msg"))
                            object.msg = $root.trpc.qqhb.access.Msg.toObject(message.msg, options);
                        if (message.answer != null && message.hasOwnProperty("answer"))
                            object.answer = message.answer;
                        if (message.hbFrom != null && message.hasOwnProperty("hbFrom"))
                            object.hbFrom = options.enums === String ? $root.trpc.qqhb.access.HbFromType[message.hbFrom] === undefined ? message.hbFrom : $root.trpc.qqhb.access.HbFromType[message.hbFrom] : message.hbFrom;
                        if (message.preGrabToken != null && message.hasOwnProperty("preGrabToken"))
                            object.preGrabToken = message.preGrabToken;
                        if (message.auth != null && message.hasOwnProperty("auth"))
                            object.auth = $root.trpc.qqhb.access.Auth.toObject(message.auth, options);
                        if (message.payFlag != null && message.hasOwnProperty("payFlag"))
                            object.payFlag = options.enums === String ? $root.trpc.qqhb.access.PayFlag[message.payFlag] === undefined ? message.payFlag : $root.trpc.qqhb.access.PayFlag[message.payFlag] : message.payFlag;
                        if (message.sendUin != null && message.hasOwnProperty("sendUin"))
                            object.sendUin = message.sendUin;
                        return object;
                    };
    
                    /**
                     * Converts this HBGrabReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    HBGrabReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for HBGrabReq
                     * @function getTypeUrl
                     * @memberof trpc.qqhb.access.HBGrabReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    HBGrabReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qqhb.access.HBGrabReq";
                    };
    
                    return HBGrabReq;
                })();
    
                access.HBGrabRsp = (function() {
    
                    /**
                     * Properties of a HBGrabRsp.
                     * @memberof trpc.qqhb.access
                     * @interface IHBGrabRsp
                     * @property {trpc.qqhb.access.EnvState|null} [state] HBGrabRsp state
                     * @property {number|Long|null} [amount] HBGrabRsp amount
                     * @property {trpc.qqhb.access.IHBGrabDetail|null} [sendObject] HBGrabRsp sendObject
                     * @property {boolean|null} [needRealname] HBGrabRsp needRealname
                     */
    
                    /**
                     * Constructs a new HBGrabRsp.
                     * @memberof trpc.qqhb.access
                     * @classdesc Represents a HBGrabRsp.
                     * @implements IHBGrabRsp
                     * @constructor
                     * @param {trpc.qqhb.access.IHBGrabRsp=} [properties] Properties to set
                     */
                    function HBGrabRsp(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * HBGrabRsp state.
                     * @member {trpc.qqhb.access.EnvState} state
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @instance
                     */
                    HBGrabRsp.prototype.state = 0;
    
                    /**
                     * HBGrabRsp amount.
                     * @member {number|Long} amount
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @instance
                     */
                    HBGrabRsp.prototype.amount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * HBGrabRsp sendObject.
                     * @member {trpc.qqhb.access.IHBGrabDetail|null|undefined} sendObject
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @instance
                     */
                    HBGrabRsp.prototype.sendObject = null;
    
                    /**
                     * HBGrabRsp needRealname.
                     * @member {boolean} needRealname
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @instance
                     */
                    HBGrabRsp.prototype.needRealname = false;
    
                    /**
                     * Creates a new HBGrabRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @static
                     * @param {trpc.qqhb.access.IHBGrabRsp=} [properties] Properties to set
                     * @returns {trpc.qqhb.access.HBGrabRsp} HBGrabRsp instance
                     */
                    HBGrabRsp.create = function create(properties) {
                        return new HBGrabRsp(properties);
                    };
    
                    /**
                     * Encodes the specified HBGrabRsp message. Does not implicitly {@link trpc.qqhb.access.HBGrabRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @static
                     * @param {trpc.qqhb.access.IHBGrabRsp} message HBGrabRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBGrabRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.state != null && Object.hasOwnProperty.call(message, "state"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.state);
                        if (message.amount != null && Object.hasOwnProperty.call(message, "amount"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int64(message.amount);
                        if (message.sendObject != null && Object.hasOwnProperty.call(message, "sendObject"))
                            $root.trpc.qqhb.access.HBGrabDetail.encode(message.sendObject, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
                        if (message.needRealname != null && Object.hasOwnProperty.call(message, "needRealname"))
                            writer.uint32(/* id 4, wireType 0 =*/32).bool(message.needRealname);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified HBGrabRsp message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBGrabRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @static
                     * @param {trpc.qqhb.access.IHBGrabRsp} message HBGrabRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBGrabRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a HBGrabRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qqhb.access.HBGrabRsp} HBGrabRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBGrabRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qqhb.access.HBGrabRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.state = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.amount = reader.int64();
                                    break;
                                }
                            case 3: {
                                    message.sendObject = $root.trpc.qqhb.access.HBGrabDetail.decode(reader, reader.uint32());
                                    break;
                                }
                            case 4: {
                                    message.needRealname = reader.bool();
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
                     * Decodes a HBGrabRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qqhb.access.HBGrabRsp} HBGrabRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBGrabRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a HBGrabRsp message.
                     * @function verify
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    HBGrabRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.state != null && message.hasOwnProperty("state"))
                            switch (message.state) {
                            default:
                                return "state: enum value expected";
                            case 0:
                            case 1:
                            case 2:
                            case 3:
                            case 4:
                            case 5:
                            case 6:
                            case 7:
                            case 8:
                            case 9:
                            case 10:
                            case 11:
                            case 12:
                            case 13:
                            case 14:
                            case 15:
                            case 16:
                                break;
                            }
                        if (message.amount != null && message.hasOwnProperty("amount"))
                            if (!$util.isInteger(message.amount) && !(message.amount && $util.isInteger(message.amount.low) && $util.isInteger(message.amount.high)))
                                return "amount: integer|Long expected";
                        if (message.sendObject != null && message.hasOwnProperty("sendObject")) {
                            var error = $root.trpc.qqhb.access.HBGrabDetail.verify(message.sendObject);
                            if (error)
                                return "sendObject." + error;
                        }
                        if (message.needRealname != null && message.hasOwnProperty("needRealname"))
                            if (typeof message.needRealname !== "boolean")
                                return "needRealname: boolean expected";
                        return null;
                    };
    
                    /**
                     * Creates a HBGrabRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qqhb.access.HBGrabRsp} HBGrabRsp
                     */
                    HBGrabRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qqhb.access.HBGrabRsp)
                            return object;
                        var message = new $root.trpc.qqhb.access.HBGrabRsp();
                        switch (object.state) {
                        default:
                            if (typeof object.state === "number") {
                                message.state = object.state;
                                break;
                            }
                            break;
                        case "NORMAL_RECV":
                        case 0:
                            message.state = 0;
                            break;
                        case "HAVE_RECV":
                        case 1:
                            message.state = 1;
                            break;
                        case "ALL_RECV":
                        case 2:
                            message.state = 2;
                            break;
                        case "EXPIRE":
                        case 3:
                            message.state = 3;
                            break;
                        case "NO_AUTH":
                        case 4:
                            message.state = 4;
                            break;
                        case "BRIEF_FULL":
                        case 5:
                            message.state = 5;
                            break;
                        case "SELF_CANNOT":
                        case 6:
                            message.state = 6;
                            break;
                        case "NO_CFT_USER":
                        case 7:
                            message.state = 7;
                            break;
                        case "UN_GRAP":
                        case 8:
                            message.state = 8;
                            break;
                        case "DATE_OVERDUE":
                        case 9:
                            message.state = 9;
                            break;
                        case "HAVE_RECV_POP":
                        case 10:
                            message.state = 10;
                            break;
                        case "CAN_RECV":
                        case 11:
                            message.state = 11;
                            break;
                        case "IDIOM_DISMATCH":
                        case 12:
                            message.state = 12;
                            break;
                        case "IDIOM_REPEAT":
                        case 13:
                            message.state = 13;
                            break;
                        case "POEM_END":
                        case 14:
                            message.state = 14;
                            break;
                        case "RAREWORD_FAIL":
                        case 15:
                            message.state = 15;
                            break;
                        case "HBCAN_OPEN":
                        case 16:
                            message.state = 16;
                            break;
                        }
                        if (object.amount != null)
                            if ($util.Long)
                                (message.amount = $util.Long.fromValue(object.amount)).unsigned = false;
                            else if (typeof object.amount === "string")
                                message.amount = parseInt(object.amount, 10);
                            else if (typeof object.amount === "number")
                                message.amount = object.amount;
                            else if (typeof object.amount === "object")
                                message.amount = new $util.LongBits(object.amount.low >>> 0, object.amount.high >>> 0).toNumber();
                        if (object.sendObject != null) {
                            if (typeof object.sendObject !== "object")
                                throw TypeError(".trpc.qqhb.access.HBGrabRsp.sendObject: object expected");
                            message.sendObject = $root.trpc.qqhb.access.HBGrabDetail.fromObject(object.sendObject);
                        }
                        if (object.needRealname != null)
                            message.needRealname = Boolean(object.needRealname);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a HBGrabRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @static
                     * @param {trpc.qqhb.access.HBGrabRsp} message HBGrabRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    HBGrabRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.state = options.enums === String ? "NORMAL_RECV" : 0;
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.amount = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.amount = options.longs === String ? "0" : 0;
                            object.sendObject = null;
                            object.needRealname = false;
                        }
                        if (message.state != null && message.hasOwnProperty("state"))
                            object.state = options.enums === String ? $root.trpc.qqhb.access.EnvState[message.state] === undefined ? message.state : $root.trpc.qqhb.access.EnvState[message.state] : message.state;
                        if (message.amount != null && message.hasOwnProperty("amount"))
                            if (typeof message.amount === "number")
                                object.amount = options.longs === String ? String(message.amount) : message.amount;
                            else
                                object.amount = options.longs === String ? $util.Long.prototype.toString.call(message.amount) : options.longs === Number ? new $util.LongBits(message.amount.low >>> 0, message.amount.high >>> 0).toNumber() : message.amount;
                        if (message.sendObject != null && message.hasOwnProperty("sendObject"))
                            object.sendObject = $root.trpc.qqhb.access.HBGrabDetail.toObject(message.sendObject, options);
                        if (message.needRealname != null && message.hasOwnProperty("needRealname"))
                            object.needRealname = message.needRealname;
                        return object;
                    };
    
                    /**
                     * Converts this HBGrabRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    HBGrabRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for HBGrabRsp
                     * @function getTypeUrl
                     * @memberof trpc.qqhb.access.HBGrabRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    HBGrabRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qqhb.access.HBGrabRsp";
                    };
    
                    return HBGrabRsp;
                })();
    
                access.HBGrabDetail = (function() {
    
                    /**
                     * Properties of a HBGrabDetail.
                     * @memberof trpc.qqhb.access
                     * @interface IHBGrabDetail
                     * @property {string|null} [sendUin] HBGrabDetail sendUin
                     * @property {string|null} [sendTinyid] HBGrabDetail sendTinyid
                     * @property {string|null} [sendName] HBGrabDetail sendName
                     * @property {trpc.qqhb.access.OrderChannel|null} [channel] HBGrabDetail channel
                     * @property {string|null} [busType] HBGrabDetail busType
                     * @property {string|null} [wishing] HBGrabDetail wishing
                     * @property {string|null} [type] HBGrabDetail type
                     * @property {string|null} [grabUinList] HBGrabDetail grabUinList
                     * @property {string|null} [listid] HBGrabDetail listid
                     * @property {boolean|null} [isOwner] HBGrabDetail isOwner
                     * @property {boolean|null} [isFirstGrap] HBGrabDetail isFirstGrap
                     * @property {trpc.qqhb.access.PayType|null} [payType] HBGrabDetail payType
                     * @property {number|Long|null} [totalAmount] HBGrabDetail totalAmount
                     * @property {number|Long|null} [totalNum] HBGrabDetail totalNum
                     * @property {number|Long|null} [recvAmount] HBGrabDetail recvAmount
                     * @property {number|Long|null} [recvNum] HBGrabDetail recvNum
                     */
    
                    /**
                     * Constructs a new HBGrabDetail.
                     * @memberof trpc.qqhb.access
                     * @classdesc Represents a HBGrabDetail.
                     * @implements IHBGrabDetail
                     * @constructor
                     * @param {trpc.qqhb.access.IHBGrabDetail=} [properties] Properties to set
                     */
                    function HBGrabDetail(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * HBGrabDetail sendUin.
                     * @member {string} sendUin
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.sendUin = "";
    
                    /**
                     * HBGrabDetail sendTinyid.
                     * @member {string} sendTinyid
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.sendTinyid = "";
    
                    /**
                     * HBGrabDetail sendName.
                     * @member {string} sendName
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.sendName = "";
    
                    /**
                     * HBGrabDetail channel.
                     * @member {trpc.qqhb.access.OrderChannel} channel
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.channel = 0;
    
                    /**
                     * HBGrabDetail busType.
                     * @member {string} busType
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.busType = "";
    
                    /**
                     * HBGrabDetail wishing.
                     * @member {string} wishing
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.wishing = "";
    
                    /**
                     * HBGrabDetail type.
                     * @member {string} type
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.type = "";
    
                    /**
                     * HBGrabDetail grabUinList.
                     * @member {string} grabUinList
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.grabUinList = "";
    
                    /**
                     * HBGrabDetail listid.
                     * @member {string} listid
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.listid = "";
    
                    /**
                     * HBGrabDetail isOwner.
                     * @member {boolean} isOwner
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.isOwner = false;
    
                    /**
                     * HBGrabDetail isFirstGrap.
                     * @member {boolean} isFirstGrap
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.isFirstGrap = false;
    
                    /**
                     * HBGrabDetail payType.
                     * @member {trpc.qqhb.access.PayType} payType
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.payType = 0;
    
                    /**
                     * HBGrabDetail totalAmount.
                     * @member {number|Long} totalAmount
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.totalAmount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * HBGrabDetail totalNum.
                     * @member {number|Long} totalNum
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.totalNum = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * HBGrabDetail recvAmount.
                     * @member {number|Long} recvAmount
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.recvAmount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * HBGrabDetail recvNum.
                     * @member {number|Long} recvNum
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     */
                    HBGrabDetail.prototype.recvNum = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * Creates a new HBGrabDetail instance using the specified properties.
                     * @function create
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @static
                     * @param {trpc.qqhb.access.IHBGrabDetail=} [properties] Properties to set
                     * @returns {trpc.qqhb.access.HBGrabDetail} HBGrabDetail instance
                     */
                    HBGrabDetail.create = function create(properties) {
                        return new HBGrabDetail(properties);
                    };
    
                    /**
                     * Encodes the specified HBGrabDetail message. Does not implicitly {@link trpc.qqhb.access.HBGrabDetail.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @static
                     * @param {trpc.qqhb.access.IHBGrabDetail} message HBGrabDetail message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBGrabDetail.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.sendUin != null && Object.hasOwnProperty.call(message, "sendUin"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.sendUin);
                        if (message.sendTinyid != null && Object.hasOwnProperty.call(message, "sendTinyid"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.sendTinyid);
                        if (message.sendName != null && Object.hasOwnProperty.call(message, "sendName"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.sendName);
                        if (message.channel != null && Object.hasOwnProperty.call(message, "channel"))
                            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.channel);
                        if (message.busType != null && Object.hasOwnProperty.call(message, "busType"))
                            writer.uint32(/* id 5, wireType 2 =*/42).string(message.busType);
                        if (message.wishing != null && Object.hasOwnProperty.call(message, "wishing"))
                            writer.uint32(/* id 6, wireType 2 =*/50).string(message.wishing);
                        if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                            writer.uint32(/* id 7, wireType 2 =*/58).string(message.type);
                        if (message.grabUinList != null && Object.hasOwnProperty.call(message, "grabUinList"))
                            writer.uint32(/* id 8, wireType 2 =*/66).string(message.grabUinList);
                        if (message.listid != null && Object.hasOwnProperty.call(message, "listid"))
                            writer.uint32(/* id 9, wireType 2 =*/74).string(message.listid);
                        if (message.isOwner != null && Object.hasOwnProperty.call(message, "isOwner"))
                            writer.uint32(/* id 10, wireType 0 =*/80).bool(message.isOwner);
                        if (message.isFirstGrap != null && Object.hasOwnProperty.call(message, "isFirstGrap"))
                            writer.uint32(/* id 11, wireType 0 =*/88).bool(message.isFirstGrap);
                        if (message.payType != null && Object.hasOwnProperty.call(message, "payType"))
                            writer.uint32(/* id 12, wireType 0 =*/96).int32(message.payType);
                        if (message.totalAmount != null && Object.hasOwnProperty.call(message, "totalAmount"))
                            writer.uint32(/* id 13, wireType 0 =*/104).int64(message.totalAmount);
                        if (message.totalNum != null && Object.hasOwnProperty.call(message, "totalNum"))
                            writer.uint32(/* id 14, wireType 0 =*/112).int64(message.totalNum);
                        if (message.recvAmount != null && Object.hasOwnProperty.call(message, "recvAmount"))
                            writer.uint32(/* id 15, wireType 0 =*/120).int64(message.recvAmount);
                        if (message.recvNum != null && Object.hasOwnProperty.call(message, "recvNum"))
                            writer.uint32(/* id 16, wireType 0 =*/128).int64(message.recvNum);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified HBGrabDetail message, length delimited. Does not implicitly {@link trpc.qqhb.access.HBGrabDetail.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @static
                     * @param {trpc.qqhb.access.IHBGrabDetail} message HBGrabDetail message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    HBGrabDetail.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a HBGrabDetail message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qqhb.access.HBGrabDetail} HBGrabDetail
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBGrabDetail.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qqhb.access.HBGrabDetail();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.sendUin = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.sendTinyid = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.sendName = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.channel = reader.int32();
                                    break;
                                }
                            case 5: {
                                    message.busType = reader.string();
                                    break;
                                }
                            case 6: {
                                    message.wishing = reader.string();
                                    break;
                                }
                            case 7: {
                                    message.type = reader.string();
                                    break;
                                }
                            case 8: {
                                    message.grabUinList = reader.string();
                                    break;
                                }
                            case 9: {
                                    message.listid = reader.string();
                                    break;
                                }
                            case 10: {
                                    message.isOwner = reader.bool();
                                    break;
                                }
                            case 11: {
                                    message.isFirstGrap = reader.bool();
                                    break;
                                }
                            case 12: {
                                    message.payType = reader.int32();
                                    break;
                                }
                            case 13: {
                                    message.totalAmount = reader.int64();
                                    break;
                                }
                            case 14: {
                                    message.totalNum = reader.int64();
                                    break;
                                }
                            case 15: {
                                    message.recvAmount = reader.int64();
                                    break;
                                }
                            case 16: {
                                    message.recvNum = reader.int64();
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
                     * Decodes a HBGrabDetail message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qqhb.access.HBGrabDetail} HBGrabDetail
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    HBGrabDetail.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a HBGrabDetail message.
                     * @function verify
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    HBGrabDetail.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.sendUin != null && message.hasOwnProperty("sendUin"))
                            if (!$util.isString(message.sendUin))
                                return "sendUin: string expected";
                        if (message.sendTinyid != null && message.hasOwnProperty("sendTinyid"))
                            if (!$util.isString(message.sendTinyid))
                                return "sendTinyid: string expected";
                        if (message.sendName != null && message.hasOwnProperty("sendName"))
                            if (!$util.isString(message.sendName))
                                return "sendName: string expected";
                        if (message.channel != null && message.hasOwnProperty("channel"))
                            switch (message.channel) {
                            default:
                                return "channel: enum value expected";
                            case 0:
                            case 1:
                            case 2:
                            case 4:
                            case 5:
                            case 6:
                            case 8:
                            case 16:
                            case 32:
                            case 64:
                            case 128:
                            case 256:
                            case 512:
                            case 1024:
                            case 2048:
                            case 4096:
                            case 8192:
                            case 16384:
                            case 32768:
                            case 65536:
                            case 131072:
                            case 262144:
                            case 524288:
                            case 1000001:
                            case 1000002:
                            case 1000003:
                            case 1000004:
                            case 1000005:
                            case 2000000:
                                break;
                            }
                        if (message.busType != null && message.hasOwnProperty("busType"))
                            if (!$util.isString(message.busType))
                                return "busType: string expected";
                        if (message.wishing != null && message.hasOwnProperty("wishing"))
                            if (!$util.isString(message.wishing))
                                return "wishing: string expected";
                        if (message.type != null && message.hasOwnProperty("type"))
                            if (!$util.isString(message.type))
                                return "type: string expected";
                        if (message.grabUinList != null && message.hasOwnProperty("grabUinList"))
                            if (!$util.isString(message.grabUinList))
                                return "grabUinList: string expected";
                        if (message.listid != null && message.hasOwnProperty("listid"))
                            if (!$util.isString(message.listid))
                                return "listid: string expected";
                        if (message.isOwner != null && message.hasOwnProperty("isOwner"))
                            if (typeof message.isOwner !== "boolean")
                                return "isOwner: boolean expected";
                        if (message.isFirstGrap != null && message.hasOwnProperty("isFirstGrap"))
                            if (typeof message.isFirstGrap !== "boolean")
                                return "isFirstGrap: boolean expected";
                        if (message.payType != null && message.hasOwnProperty("payType"))
                            switch (message.payType) {
                            default:
                                return "payType: enum value expected";
                            case 0:
                            case 1:
                                break;
                            }
                        if (message.totalAmount != null && message.hasOwnProperty("totalAmount"))
                            if (!$util.isInteger(message.totalAmount) && !(message.totalAmount && $util.isInteger(message.totalAmount.low) && $util.isInteger(message.totalAmount.high)))
                                return "totalAmount: integer|Long expected";
                        if (message.totalNum != null && message.hasOwnProperty("totalNum"))
                            if (!$util.isInteger(message.totalNum) && !(message.totalNum && $util.isInteger(message.totalNum.low) && $util.isInteger(message.totalNum.high)))
                                return "totalNum: integer|Long expected";
                        if (message.recvAmount != null && message.hasOwnProperty("recvAmount"))
                            if (!$util.isInteger(message.recvAmount) && !(message.recvAmount && $util.isInteger(message.recvAmount.low) && $util.isInteger(message.recvAmount.high)))
                                return "recvAmount: integer|Long expected";
                        if (message.recvNum != null && message.hasOwnProperty("recvNum"))
                            if (!$util.isInteger(message.recvNum) && !(message.recvNum && $util.isInteger(message.recvNum.low) && $util.isInteger(message.recvNum.high)))
                                return "recvNum: integer|Long expected";
                        return null;
                    };
    
                    /**
                     * Creates a HBGrabDetail message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qqhb.access.HBGrabDetail} HBGrabDetail
                     */
                    HBGrabDetail.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qqhb.access.HBGrabDetail)
                            return object;
                        var message = new $root.trpc.qqhb.access.HBGrabDetail();
                        if (object.sendUin != null)
                            message.sendUin = String(object.sendUin);
                        if (object.sendTinyid != null)
                            message.sendTinyid = String(object.sendTinyid);
                        if (object.sendName != null)
                            message.sendName = String(object.sendName);
                        switch (object.channel) {
                        default:
                            if (typeof object.channel === "number") {
                                message.channel = object.channel;
                                break;
                            }
                            break;
                        case "UNKNOWN":
                        case 0:
                            message.channel = 0;
                            break;
                        case "PERSONAL":
                        case 1:
                            message.channel = 1;
                            break;
                        case "MECHANT":
                        case 2:
                            message.channel = 2;
                            break;
                        case "QIYE":
                        case 4:
                            message.channel = 4;
                            break;
                        case "NAMELESS":
                        case 5:
                            message.channel = 5;
                            break;
                        case "PASSWORD":
                        case 6:
                            message.channel = 6;
                            break;
                        case "VIP":
                        case 8:
                            message.channel = 8;
                            break;
                        case "NONAME":
                        case 16:
                            message.channel = 16;
                            break;
                        case "PASSWD":
                        case 32:
                            message.channel = 32;
                            break;
                        case "REDHELPER":
                        case 64:
                            message.channel = 64;
                            break;
                        case "FEED_REWORD":
                        case 128:
                            message.channel = 128;
                            break;
                        case "BIGV_REWORD":
                        case 256:
                            message.channel = 256;
                            break;
                        case "FEED_VISTOR":
                        case 512:
                            message.channel = 512;
                            break;
                        case "DIRECTION":
                        case 1024:
                            message.channel = 1024;
                            break;
                        case "F2F_QRCODE":
                        case 2048:
                            message.channel = 2048;
                            break;
                        case "LBS":
                        case 4096:
                            message.channel = 4096;
                            break;
                        case "CHAT":
                        case 8192:
                            message.channel = 8192;
                            break;
                        case "VIDEO_CHAT":
                        case 16384:
                            message.channel = 16384;
                            break;
                        case "VIDEO_REWORD":
                        case 32768:
                            message.channel = 32768;
                            break;
                        case "PASSWD_VOICE":
                        case 65536:
                            message.channel = 65536;
                            break;
                        case "PASSWD_SONG":
                        case 131072:
                            message.channel = 131072;
                            break;
                        case "EMOTICON":
                        case 262144:
                            message.channel = 262144;
                            break;
                        case "IDIOM":
                        case 524288:
                            message.channel = 524288;
                            break;
                        case "DRAW":
                        case 1000001:
                            message.channel = 1000001;
                            break;
                        case "KUAKUA":
                        case 1000002:
                            message.channel = 1000002;
                            break;
                        case "RAREWORD":
                        case 1000003:
                            message.channel = 1000003;
                            break;
                        case "BIRTHDAY":
                        case 1000004:
                            message.channel = 1000004;
                            break;
                        case "FESTIVAL":
                        case 1000005:
                            message.channel = 1000005;
                            break;
                        case "BACK_VIPGIFT":
                        case 2000000:
                            message.channel = 2000000;
                            break;
                        }
                        if (object.busType != null)
                            message.busType = String(object.busType);
                        if (object.wishing != null)
                            message.wishing = String(object.wishing);
                        if (object.type != null)
                            message.type = String(object.type);
                        if (object.grabUinList != null)
                            message.grabUinList = String(object.grabUinList);
                        if (object.listid != null)
                            message.listid = String(object.listid);
                        if (object.isOwner != null)
                            message.isOwner = Boolean(object.isOwner);
                        if (object.isFirstGrap != null)
                            message.isFirstGrap = Boolean(object.isFirstGrap);
                        switch (object.payType) {
                        default:
                            if (typeof object.payType === "number") {
                                message.payType = object.payType;
                                break;
                            }
                            break;
                        case "BALANCE":
                        case 0:
                            message.payType = 0;
                            break;
                        case "BANKCARD":
                        case 1:
                            message.payType = 1;
                            break;
                        }
                        if (object.totalAmount != null)
                            if ($util.Long)
                                (message.totalAmount = $util.Long.fromValue(object.totalAmount)).unsigned = false;
                            else if (typeof object.totalAmount === "string")
                                message.totalAmount = parseInt(object.totalAmount, 10);
                            else if (typeof object.totalAmount === "number")
                                message.totalAmount = object.totalAmount;
                            else if (typeof object.totalAmount === "object")
                                message.totalAmount = new $util.LongBits(object.totalAmount.low >>> 0, object.totalAmount.high >>> 0).toNumber();
                        if (object.totalNum != null)
                            if ($util.Long)
                                (message.totalNum = $util.Long.fromValue(object.totalNum)).unsigned = false;
                            else if (typeof object.totalNum === "string")
                                message.totalNum = parseInt(object.totalNum, 10);
                            else if (typeof object.totalNum === "number")
                                message.totalNum = object.totalNum;
                            else if (typeof object.totalNum === "object")
                                message.totalNum = new $util.LongBits(object.totalNum.low >>> 0, object.totalNum.high >>> 0).toNumber();
                        if (object.recvAmount != null)
                            if ($util.Long)
                                (message.recvAmount = $util.Long.fromValue(object.recvAmount)).unsigned = false;
                            else if (typeof object.recvAmount === "string")
                                message.recvAmount = parseInt(object.recvAmount, 10);
                            else if (typeof object.recvAmount === "number")
                                message.recvAmount = object.recvAmount;
                            else if (typeof object.recvAmount === "object")
                                message.recvAmount = new $util.LongBits(object.recvAmount.low >>> 0, object.recvAmount.high >>> 0).toNumber();
                        if (object.recvNum != null)
                            if ($util.Long)
                                (message.recvNum = $util.Long.fromValue(object.recvNum)).unsigned = false;
                            else if (typeof object.recvNum === "string")
                                message.recvNum = parseInt(object.recvNum, 10);
                            else if (typeof object.recvNum === "number")
                                message.recvNum = object.recvNum;
                            else if (typeof object.recvNum === "object")
                                message.recvNum = new $util.LongBits(object.recvNum.low >>> 0, object.recvNum.high >>> 0).toNumber();
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a HBGrabDetail message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @static
                     * @param {trpc.qqhb.access.HBGrabDetail} message HBGrabDetail
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    HBGrabDetail.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.sendUin = "";
                            object.sendTinyid = "";
                            object.sendName = "";
                            object.channel = options.enums === String ? "UNKNOWN" : 0;
                            object.busType = "";
                            object.wishing = "";
                            object.type = "";
                            object.grabUinList = "";
                            object.listid = "";
                            object.isOwner = false;
                            object.isFirstGrap = false;
                            object.payType = options.enums === String ? "BALANCE" : 0;
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.totalAmount = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.totalAmount = options.longs === String ? "0" : 0;
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.totalNum = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.totalNum = options.longs === String ? "0" : 0;
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.recvAmount = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.recvAmount = options.longs === String ? "0" : 0;
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.recvNum = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.recvNum = options.longs === String ? "0" : 0;
                        }
                        if (message.sendUin != null && message.hasOwnProperty("sendUin"))
                            object.sendUin = message.sendUin;
                        if (message.sendTinyid != null && message.hasOwnProperty("sendTinyid"))
                            object.sendTinyid = message.sendTinyid;
                        if (message.sendName != null && message.hasOwnProperty("sendName"))
                            object.sendName = message.sendName;
                        if (message.channel != null && message.hasOwnProperty("channel"))
                            object.channel = options.enums === String ? $root.trpc.qqhb.access.OrderChannel[message.channel] === undefined ? message.channel : $root.trpc.qqhb.access.OrderChannel[message.channel] : message.channel;
                        if (message.busType != null && message.hasOwnProperty("busType"))
                            object.busType = message.busType;
                        if (message.wishing != null && message.hasOwnProperty("wishing"))
                            object.wishing = message.wishing;
                        if (message.type != null && message.hasOwnProperty("type"))
                            object.type = message.type;
                        if (message.grabUinList != null && message.hasOwnProperty("grabUinList"))
                            object.grabUinList = message.grabUinList;
                        if (message.listid != null && message.hasOwnProperty("listid"))
                            object.listid = message.listid;
                        if (message.isOwner != null && message.hasOwnProperty("isOwner"))
                            object.isOwner = message.isOwner;
                        if (message.isFirstGrap != null && message.hasOwnProperty("isFirstGrap"))
                            object.isFirstGrap = message.isFirstGrap;
                        if (message.payType != null && message.hasOwnProperty("payType"))
                            object.payType = options.enums === String ? $root.trpc.qqhb.access.PayType[message.payType] === undefined ? message.payType : $root.trpc.qqhb.access.PayType[message.payType] : message.payType;
                        if (message.totalAmount != null && message.hasOwnProperty("totalAmount"))
                            if (typeof message.totalAmount === "number")
                                object.totalAmount = options.longs === String ? String(message.totalAmount) : message.totalAmount;
                            else
                                object.totalAmount = options.longs === String ? $util.Long.prototype.toString.call(message.totalAmount) : options.longs === Number ? new $util.LongBits(message.totalAmount.low >>> 0, message.totalAmount.high >>> 0).toNumber() : message.totalAmount;
                        if (message.totalNum != null && message.hasOwnProperty("totalNum"))
                            if (typeof message.totalNum === "number")
                                object.totalNum = options.longs === String ? String(message.totalNum) : message.totalNum;
                            else
                                object.totalNum = options.longs === String ? $util.Long.prototype.toString.call(message.totalNum) : options.longs === Number ? new $util.LongBits(message.totalNum.low >>> 0, message.totalNum.high >>> 0).toNumber() : message.totalNum;
                        if (message.recvAmount != null && message.hasOwnProperty("recvAmount"))
                            if (typeof message.recvAmount === "number")
                                object.recvAmount = options.longs === String ? String(message.recvAmount) : message.recvAmount;
                            else
                                object.recvAmount = options.longs === String ? $util.Long.prototype.toString.call(message.recvAmount) : options.longs === Number ? new $util.LongBits(message.recvAmount.low >>> 0, message.recvAmount.high >>> 0).toNumber() : message.recvAmount;
                        if (message.recvNum != null && message.hasOwnProperty("recvNum"))
                            if (typeof message.recvNum === "number")
                                object.recvNum = options.longs === String ? String(message.recvNum) : message.recvNum;
                            else
                                object.recvNum = options.longs === String ? $util.Long.prototype.toString.call(message.recvNum) : options.longs === Number ? new $util.LongBits(message.recvNum.low >>> 0, message.recvNum.high >>> 0).toNumber() : message.recvNum;
                        return object;
                    };
    
                    /**
                     * Converts this HBGrabDetail to JSON.
                     * @function toJSON
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    HBGrabDetail.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for HBGrabDetail
                     * @function getTypeUrl
                     * @memberof trpc.qqhb.access.HBGrabDetail
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    HBGrabDetail.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qqhb.access.HBGrabDetail";
                    };
    
                    return HBGrabDetail;
                })();
    
                access.Msg = (function() {
    
                    /**
                     * Properties of a Msg.
                     * @memberof trpc.qqhb.access
                     * @interface IMsg
                     * @property {string|null} [seq] Msg seq
                     * @property {string|null} [id] Msg id
                     * @property {string|null} [md5] Msg md5
                     */
    
                    /**
                     * Constructs a new Msg.
                     * @memberof trpc.qqhb.access
                     * @classdesc Represents a Msg.
                     * @implements IMsg
                     * @constructor
                     * @param {trpc.qqhb.access.IMsg=} [properties] Properties to set
                     */
                    function Msg(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * Msg seq.
                     * @member {string} seq
                     * @memberof trpc.qqhb.access.Msg
                     * @instance
                     */
                    Msg.prototype.seq = "";
    
                    /**
                     * Msg id.
                     * @member {string} id
                     * @memberof trpc.qqhb.access.Msg
                     * @instance
                     */
                    Msg.prototype.id = "";
    
                    /**
                     * Msg md5.
                     * @member {string} md5
                     * @memberof trpc.qqhb.access.Msg
                     * @instance
                     */
                    Msg.prototype.md5 = "";
    
                    /**
                     * Creates a new Msg instance using the specified properties.
                     * @function create
                     * @memberof trpc.qqhb.access.Msg
                     * @static
                     * @param {trpc.qqhb.access.IMsg=} [properties] Properties to set
                     * @returns {trpc.qqhb.access.Msg} Msg instance
                     */
                    Msg.create = function create(properties) {
                        return new Msg(properties);
                    };
    
                    /**
                     * Encodes the specified Msg message. Does not implicitly {@link trpc.qqhb.access.Msg.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qqhb.access.Msg
                     * @static
                     * @param {trpc.qqhb.access.IMsg} message Msg message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Msg.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.seq != null && Object.hasOwnProperty.call(message, "seq"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.seq);
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.id);
                        if (message.md5 != null && Object.hasOwnProperty.call(message, "md5"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.md5);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified Msg message, length delimited. Does not implicitly {@link trpc.qqhb.access.Msg.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qqhb.access.Msg
                     * @static
                     * @param {trpc.qqhb.access.IMsg} message Msg message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Msg.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a Msg message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qqhb.access.Msg
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qqhb.access.Msg} Msg
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Msg.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qqhb.access.Msg();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.seq = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.id = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.md5 = reader.string();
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
                     * Decodes a Msg message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qqhb.access.Msg
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qqhb.access.Msg} Msg
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Msg.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a Msg message.
                     * @function verify
                     * @memberof trpc.qqhb.access.Msg
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    Msg.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.seq != null && message.hasOwnProperty("seq"))
                            if (!$util.isString(message.seq))
                                return "seq: string expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isString(message.id))
                                return "id: string expected";
                        if (message.md5 != null && message.hasOwnProperty("md5"))
                            if (!$util.isString(message.md5))
                                return "md5: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a Msg message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qqhb.access.Msg
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qqhb.access.Msg} Msg
                     */
                    Msg.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qqhb.access.Msg)
                            return object;
                        var message = new $root.trpc.qqhb.access.Msg();
                        if (object.seq != null)
                            message.seq = String(object.seq);
                        if (object.id != null)
                            message.id = String(object.id);
                        if (object.md5 != null)
                            message.md5 = String(object.md5);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a Msg message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qqhb.access.Msg
                     * @static
                     * @param {trpc.qqhb.access.Msg} message Msg
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Msg.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.seq = "";
                            object.id = "";
                            object.md5 = "";
                        }
                        if (message.seq != null && message.hasOwnProperty("seq"))
                            object.seq = message.seq;
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.md5 != null && message.hasOwnProperty("md5"))
                            object.md5 = message.md5;
                        return object;
                    };
    
                    /**
                     * Converts this Msg to JSON.
                     * @function toJSON
                     * @memberof trpc.qqhb.access.Msg
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Msg.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for Msg
                     * @function getTypeUrl
                     * @memberof trpc.qqhb.access.Msg
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    Msg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qqhb.access.Msg";
                    };
    
                    return Msg;
                })();
    
                access.GuildID = (function() {
    
                    /**
                     * Properties of a GuildID.
                     * @memberof trpc.qqhb.access
                     * @interface IGuildID
                     * @property {string|null} [guildId] GuildID guildId
                     * @property {string|null} [subGuildId] GuildID subGuildId
                     * @property {string|null} [tinyid] GuildID tinyid
                     */
    
                    /**
                     * Constructs a new GuildID.
                     * @memberof trpc.qqhb.access
                     * @classdesc Represents a GuildID.
                     * @implements IGuildID
                     * @constructor
                     * @param {trpc.qqhb.access.IGuildID=} [properties] Properties to set
                     */
                    function GuildID(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GuildID guildId.
                     * @member {string} guildId
                     * @memberof trpc.qqhb.access.GuildID
                     * @instance
                     */
                    GuildID.prototype.guildId = "";
    
                    /**
                     * GuildID subGuildId.
                     * @member {string} subGuildId
                     * @memberof trpc.qqhb.access.GuildID
                     * @instance
                     */
                    GuildID.prototype.subGuildId = "";
    
                    /**
                     * GuildID tinyid.
                     * @member {string} tinyid
                     * @memberof trpc.qqhb.access.GuildID
                     * @instance
                     */
                    GuildID.prototype.tinyid = "";
    
                    /**
                     * Creates a new GuildID instance using the specified properties.
                     * @function create
                     * @memberof trpc.qqhb.access.GuildID
                     * @static
                     * @param {trpc.qqhb.access.IGuildID=} [properties] Properties to set
                     * @returns {trpc.qqhb.access.GuildID} GuildID instance
                     */
                    GuildID.create = function create(properties) {
                        return new GuildID(properties);
                    };
    
                    /**
                     * Encodes the specified GuildID message. Does not implicitly {@link trpc.qqhb.access.GuildID.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qqhb.access.GuildID
                     * @static
                     * @param {trpc.qqhb.access.IGuildID} message GuildID message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GuildID.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.guildId != null && Object.hasOwnProperty.call(message, "guildId"))
                            writer.uint32(/* id 4, wireType 2 =*/34).string(message.guildId);
                        if (message.subGuildId != null && Object.hasOwnProperty.call(message, "subGuildId"))
                            writer.uint32(/* id 5, wireType 2 =*/42).string(message.subGuildId);
                        if (message.tinyid != null && Object.hasOwnProperty.call(message, "tinyid"))
                            writer.uint32(/* id 6, wireType 2 =*/50).string(message.tinyid);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GuildID message, length delimited. Does not implicitly {@link trpc.qqhb.access.GuildID.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qqhb.access.GuildID
                     * @static
                     * @param {trpc.qqhb.access.IGuildID} message GuildID message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GuildID.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GuildID message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qqhb.access.GuildID
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qqhb.access.GuildID} GuildID
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GuildID.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qqhb.access.GuildID();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 4: {
                                    message.guildId = reader.string();
                                    break;
                                }
                            case 5: {
                                    message.subGuildId = reader.string();
                                    break;
                                }
                            case 6: {
                                    message.tinyid = reader.string();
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
                     * Decodes a GuildID message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qqhb.access.GuildID
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qqhb.access.GuildID} GuildID
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GuildID.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GuildID message.
                     * @function verify
                     * @memberof trpc.qqhb.access.GuildID
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GuildID.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.guildId != null && message.hasOwnProperty("guildId"))
                            if (!$util.isString(message.guildId))
                                return "guildId: string expected";
                        if (message.subGuildId != null && message.hasOwnProperty("subGuildId"))
                            if (!$util.isString(message.subGuildId))
                                return "subGuildId: string expected";
                        if (message.tinyid != null && message.hasOwnProperty("tinyid"))
                            if (!$util.isString(message.tinyid))
                                return "tinyid: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a GuildID message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qqhb.access.GuildID
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qqhb.access.GuildID} GuildID
                     */
                    GuildID.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qqhb.access.GuildID)
                            return object;
                        var message = new $root.trpc.qqhb.access.GuildID();
                        if (object.guildId != null)
                            message.guildId = String(object.guildId);
                        if (object.subGuildId != null)
                            message.subGuildId = String(object.subGuildId);
                        if (object.tinyid != null)
                            message.tinyid = String(object.tinyid);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GuildID message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qqhb.access.GuildID
                     * @static
                     * @param {trpc.qqhb.access.GuildID} message GuildID
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GuildID.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.guildId = "";
                            object.subGuildId = "";
                            object.tinyid = "";
                        }
                        if (message.guildId != null && message.hasOwnProperty("guildId"))
                            object.guildId = message.guildId;
                        if (message.subGuildId != null && message.hasOwnProperty("subGuildId"))
                            object.subGuildId = message.subGuildId;
                        if (message.tinyid != null && message.hasOwnProperty("tinyid"))
                            object.tinyid = message.tinyid;
                        return object;
                    };
    
                    /**
                     * Converts this GuildID to JSON.
                     * @function toJSON
                     * @memberof trpc.qqhb.access.GuildID
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GuildID.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GuildID
                     * @function getTypeUrl
                     * @memberof trpc.qqhb.access.GuildID
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GuildID.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qqhb.access.GuildID";
                    };
    
                    return GuildID;
                })();
    
                access.Auth = (function() {
    
                    /**
                     * Properties of an Auth.
                     * @memberof trpc.qqhb.access
                     * @interface IAuth
                     * @property {string|null} [authkey] Auth authkey
                     * @property {string|null} [pcAuthkey] Auth pcAuthkey
                     * @property {string|null} [hgSign] Auth hgSign
                     */
    
                    /**
                     * Constructs a new Auth.
                     * @memberof trpc.qqhb.access
                     * @classdesc Represents an Auth.
                     * @implements IAuth
                     * @constructor
                     * @param {trpc.qqhb.access.IAuth=} [properties] Properties to set
                     */
                    function Auth(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * Auth authkey.
                     * @member {string} authkey
                     * @memberof trpc.qqhb.access.Auth
                     * @instance
                     */
                    Auth.prototype.authkey = "";
    
                    /**
                     * Auth pcAuthkey.
                     * @member {string} pcAuthkey
                     * @memberof trpc.qqhb.access.Auth
                     * @instance
                     */
                    Auth.prototype.pcAuthkey = "";
    
                    /**
                     * Auth hgSign.
                     * @member {string} hgSign
                     * @memberof trpc.qqhb.access.Auth
                     * @instance
                     */
                    Auth.prototype.hgSign = "";
    
                    /**
                     * Creates a new Auth instance using the specified properties.
                     * @function create
                     * @memberof trpc.qqhb.access.Auth
                     * @static
                     * @param {trpc.qqhb.access.IAuth=} [properties] Properties to set
                     * @returns {trpc.qqhb.access.Auth} Auth instance
                     */
                    Auth.create = function create(properties) {
                        return new Auth(properties);
                    };
    
                    /**
                     * Encodes the specified Auth message. Does not implicitly {@link trpc.qqhb.access.Auth.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qqhb.access.Auth
                     * @static
                     * @param {trpc.qqhb.access.IAuth} message Auth message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Auth.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.authkey != null && Object.hasOwnProperty.call(message, "authkey"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.authkey);
                        if (message.pcAuthkey != null && Object.hasOwnProperty.call(message, "pcAuthkey"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.pcAuthkey);
                        if (message.hgSign != null && Object.hasOwnProperty.call(message, "hgSign"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.hgSign);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified Auth message, length delimited. Does not implicitly {@link trpc.qqhb.access.Auth.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qqhb.access.Auth
                     * @static
                     * @param {trpc.qqhb.access.IAuth} message Auth message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Auth.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes an Auth message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qqhb.access.Auth
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qqhb.access.Auth} Auth
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Auth.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qqhb.access.Auth();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.authkey = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.pcAuthkey = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.hgSign = reader.string();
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
                     * Decodes an Auth message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qqhb.access.Auth
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qqhb.access.Auth} Auth
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Auth.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies an Auth message.
                     * @function verify
                     * @memberof trpc.qqhb.access.Auth
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    Auth.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.authkey != null && message.hasOwnProperty("authkey"))
                            if (!$util.isString(message.authkey))
                                return "authkey: string expected";
                        if (message.pcAuthkey != null && message.hasOwnProperty("pcAuthkey"))
                            if (!$util.isString(message.pcAuthkey))
                                return "pcAuthkey: string expected";
                        if (message.hgSign != null && message.hasOwnProperty("hgSign"))
                            if (!$util.isString(message.hgSign))
                                return "hgSign: string expected";
                        return null;
                    };
    
                    /**
                     * Creates an Auth message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qqhb.access.Auth
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qqhb.access.Auth} Auth
                     */
                    Auth.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qqhb.access.Auth)
                            return object;
                        var message = new $root.trpc.qqhb.access.Auth();
                        if (object.authkey != null)
                            message.authkey = String(object.authkey);
                        if (object.pcAuthkey != null)
                            message.pcAuthkey = String(object.pcAuthkey);
                        if (object.hgSign != null)
                            message.hgSign = String(object.hgSign);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from an Auth message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qqhb.access.Auth
                     * @static
                     * @param {trpc.qqhb.access.Auth} message Auth
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Auth.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.authkey = "";
                            object.pcAuthkey = "";
                            object.hgSign = "";
                        }
                        if (message.authkey != null && message.hasOwnProperty("authkey"))
                            object.authkey = message.authkey;
                        if (message.pcAuthkey != null && message.hasOwnProperty("pcAuthkey"))
                            object.pcAuthkey = message.pcAuthkey;
                        if (message.hgSign != null && message.hasOwnProperty("hgSign"))
                            object.hgSign = message.hgSign;
                        return object;
                    };
    
                    /**
                     * Converts this Auth to JSON.
                     * @function toJSON
                     * @memberof trpc.qqhb.access.Auth
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Auth.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for Auth
                     * @function getTypeUrl
                     * @memberof trpc.qqhb.access.Auth
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    Auth.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qqhb.access.Auth";
                    };
    
                    return Auth;
                })();
    
                /**
                 * EnvState enum.
                 * @name trpc.qqhb.access.EnvState
                 * @enum {number}
                 * @property {number} NORMAL_RECV=0 NORMAL_RECV value
                 * @property {number} HAVE_RECV=1 HAVE_RECV value
                 * @property {number} ALL_RECV=2 ALL_RECV value
                 * @property {number} EXPIRE=3 EXPIRE value
                 * @property {number} NO_AUTH=4 NO_AUTH value
                 * @property {number} BRIEF_FULL=5 BRIEF_FULL value
                 * @property {number} SELF_CANNOT=6 SELF_CANNOT value
                 * @property {number} NO_CFT_USER=7 NO_CFT_USER value
                 * @property {number} UN_GRAP=8 UN_GRAP value
                 * @property {number} DATE_OVERDUE=9 DATE_OVERDUE value
                 * @property {number} HAVE_RECV_POP=10 HAVE_RECV_POP value
                 * @property {number} CAN_RECV=11 CAN_RECV value
                 * @property {number} IDIOM_DISMATCH=12 IDIOM_DISMATCH value
                 * @property {number} IDIOM_REPEAT=13 IDIOM_REPEAT value
                 * @property {number} POEM_END=14 POEM_END value
                 * @property {number} RAREWORD_FAIL=15 RAREWORD_FAIL value
                 * @property {number} HBCAN_OPEN=16 HBCAN_OPEN value
                 */
                access.EnvState = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "NORMAL_RECV"] = 0;
                    values[valuesById[1] = "HAVE_RECV"] = 1;
                    values[valuesById[2] = "ALL_RECV"] = 2;
                    values[valuesById[3] = "EXPIRE"] = 3;
                    values[valuesById[4] = "NO_AUTH"] = 4;
                    values[valuesById[5] = "BRIEF_FULL"] = 5;
                    values[valuesById[6] = "SELF_CANNOT"] = 6;
                    values[valuesById[7] = "NO_CFT_USER"] = 7;
                    values[valuesById[8] = "UN_GRAP"] = 8;
                    values[valuesById[9] = "DATE_OVERDUE"] = 9;
                    values[valuesById[10] = "HAVE_RECV_POP"] = 10;
                    values[valuesById[11] = "CAN_RECV"] = 11;
                    values[valuesById[12] = "IDIOM_DISMATCH"] = 12;
                    values[valuesById[13] = "IDIOM_REPEAT"] = 13;
                    values[valuesById[14] = "POEM_END"] = 14;
                    values[valuesById[15] = "RAREWORD_FAIL"] = 15;
                    values[valuesById[16] = "HBCAN_OPEN"] = 16;
                    return values;
                })();
    
                /**
                 * PayFlag enum.
                 * @name trpc.qqhb.access.PayFlag
                 * @enum {number}
                 * @property {number} QQ=0 QQ value
                 * @property {number} WX=1 WX value
                 */
                access.PayFlag = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "QQ"] = 0;
                    values[valuesById[1] = "WX"] = 1;
                    return values;
                })();
    
                /**
                 * PayType enum.
                 * @name trpc.qqhb.access.PayType
                 * @enum {number}
                 * @property {number} BALANCE=0 BALANCE value
                 * @property {number} BANKCARD=1 BANKCARD value
                 */
                access.PayType = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "BALANCE"] = 0;
                    values[valuesById[1] = "BANKCARD"] = 1;
                    return values;
                })();
    
                /**
                 * HbFromType enum.
                 * @name trpc.qqhb.access.HbFromType
                 * @enum {number}
                 * @property {number} NA=0 NA value
                 * @property {number} WZRY=1 WZRY value
                 * @property {number} GAME=2 GAME value
                 * @property {number} H5=100 H5 value
                 */
                access.HbFromType = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "NA"] = 0;
                    values[valuesById[1] = "WZRY"] = 1;
                    values[valuesById[2] = "GAME"] = 2;
                    values[valuesById[100] = "H5"] = 100;
                    return values;
                })();
    
                /**
                 * OrderChannel enum.
                 * @name trpc.qqhb.access.OrderChannel
                 * @enum {number}
                 * @property {number} UNKNOWN=0 UNKNOWN value
                 * @property {number} PERSONAL=1 PERSONAL value
                 * @property {number} MECHANT=2 MECHANT value
                 * @property {number} QIYE=4 QIYE value
                 * @property {number} NAMELESS=5 NAMELESS value
                 * @property {number} PASSWORD=6 PASSWORD value
                 * @property {number} VIP=8 VIP value
                 * @property {number} NONAME=16 NONAME value
                 * @property {number} PASSWD=32 PASSWD value
                 * @property {number} REDHELPER=64 REDHELPER value
                 * @property {number} FEED_REWORD=128 FEED_REWORD value
                 * @property {number} BIGV_REWORD=256 BIGV_REWORD value
                 * @property {number} FEED_VISTOR=512 FEED_VISTOR value
                 * @property {number} DIRECTION=1024 DIRECTION value
                 * @property {number} F2F_QRCODE=2048 F2F_QRCODE value
                 * @property {number} LBS=4096 LBS value
                 * @property {number} CHAT=8192 CHAT value
                 * @property {number} VIDEO_CHAT=16384 VIDEO_CHAT value
                 * @property {number} VIDEO_REWORD=32768 VIDEO_REWORD value
                 * @property {number} PASSWD_VOICE=65536 PASSWD_VOICE value
                 * @property {number} PASSWD_SONG=131072 PASSWD_SONG value
                 * @property {number} EMOTICON=262144 EMOTICON value
                 * @property {number} IDIOM=524288 IDIOM value
                 * @property {number} DRAW=1000001 DRAW value
                 * @property {number} KUAKUA=1000002 KUAKUA value
                 * @property {number} RAREWORD=1000003 RAREWORD value
                 * @property {number} BIRTHDAY=1000004 BIRTHDAY value
                 * @property {number} FESTIVAL=1000005 FESTIVAL value
                 * @property {number} BACK_VIPGIFT=2000000 BACK_VIPGIFT value
                 */
                access.OrderChannel = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "UNKNOWN"] = 0;
                    values[valuesById[1] = "PERSONAL"] = 1;
                    values[valuesById[2] = "MECHANT"] = 2;
                    values[valuesById[4] = "QIYE"] = 4;
                    values[valuesById[5] = "NAMELESS"] = 5;
                    values[valuesById[6] = "PASSWORD"] = 6;
                    values[valuesById[8] = "VIP"] = 8;
                    values[valuesById[16] = "NONAME"] = 16;
                    values[valuesById[32] = "PASSWD"] = 32;
                    values[valuesById[64] = "REDHELPER"] = 64;
                    values[valuesById[128] = "FEED_REWORD"] = 128;
                    values[valuesById[256] = "BIGV_REWORD"] = 256;
                    values[valuesById[512] = "FEED_VISTOR"] = 512;
                    values[valuesById[1024] = "DIRECTION"] = 1024;
                    values[valuesById[2048] = "F2F_QRCODE"] = 2048;
                    values[valuesById[4096] = "LBS"] = 4096;
                    values[valuesById[8192] = "CHAT"] = 8192;
                    values[valuesById[16384] = "VIDEO_CHAT"] = 16384;
                    values[valuesById[32768] = "VIDEO_REWORD"] = 32768;
                    values[valuesById[65536] = "PASSWD_VOICE"] = 65536;
                    values[valuesById[131072] = "PASSWD_SONG"] = 131072;
                    values[valuesById[262144] = "EMOTICON"] = 262144;
                    values[valuesById[524288] = "IDIOM"] = 524288;
                    values[valuesById[1000001] = "DRAW"] = 1000001;
                    values[valuesById[1000002] = "KUAKUA"] = 1000002;
                    values[valuesById[1000003] = "RAREWORD"] = 1000003;
                    values[valuesById[1000004] = "BIRTHDAY"] = 1000004;
                    values[valuesById[1000005] = "FESTIVAL"] = 1000005;
                    values[valuesById[2000000] = "BACK_VIPGIFT"] = 2000000;
                    return values;
                })();
    
                /**
                 * AIOType enum.
                 * @name trpc.qqhb.access.AIOType
                 * @enum {number}
                 * @property {number} UIN=0 UIN value
                 * @property {number} GROUP=1 GROUP value
                 * @property {number} GUILD=11 GUILD value
                 */
                access.AIOType = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "UIN"] = 0;
                    values[valuesById[1] = "GROUP"] = 1;
                    values[valuesById[11] = "GUILD"] = 11;
                    return values;
                })();
    
                return access;
            })();
    
            return qqhb;
        })();
    
        trpc.qpay = (function() {
    
            /**
             * Namespace qpay.
             * @memberof trpc
             * @namespace
             */
            var qpay = {};
    
            qpay.homepage2 = (function() {
    
                /**
                 * Namespace homepage2.
                 * @memberof trpc.qpay
                 * @namespace
                 */
                var homepage2 = {};
    
                homepage2.GetHomepageReq = (function() {
    
                    /**
                     * Properties of a GetHomepageReq.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetHomepageReq
                     * @property {trpc.qpay.homepage2.IHead|null} [head] GetHomepageReq head
                     */
    
                    /**
                     * Constructs a new GetHomepageReq.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetHomepageReq.
                     * @implements IGetHomepageReq
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetHomepageReq=} [properties] Properties to set
                     */
                    function GetHomepageReq(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetHomepageReq head.
                     * @member {trpc.qpay.homepage2.IHead|null|undefined} head
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @instance
                     */
                    GetHomepageReq.prototype.head = null;
    
                    /**
                     * Creates a new GetHomepageReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageReq=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetHomepageReq} GetHomepageReq instance
                     */
                    GetHomepageReq.create = function create(properties) {
                        return new GetHomepageReq(properties);
                    };
    
                    /**
                     * Encodes the specified GetHomepageReq message. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageReq} message GetHomepageReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetHomepageReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                            $root.trpc.qpay.homepage2.Head.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetHomepageReq message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageReq} message GetHomepageReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetHomepageReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetHomepageReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetHomepageReq} GetHomepageReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetHomepageReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetHomepageReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.head = $root.trpc.qpay.homepage2.Head.decode(reader, reader.uint32());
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
                     * Decodes a GetHomepageReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetHomepageReq} GetHomepageReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetHomepageReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetHomepageReq message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetHomepageReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.head != null && message.hasOwnProperty("head")) {
                            var error = $root.trpc.qpay.homepage2.Head.verify(message.head);
                            if (error)
                                return "head." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetHomepageReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetHomepageReq} GetHomepageReq
                     */
                    GetHomepageReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetHomepageReq)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetHomepageReq();
                        if (object.head != null) {
                            if (typeof object.head !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageReq.head: object expected");
                            message.head = $root.trpc.qpay.homepage2.Head.fromObject(object.head);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetHomepageReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @static
                     * @param {trpc.qpay.homepage2.GetHomepageReq} message GetHomepageReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetHomepageReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            object.head = null;
                        if (message.head != null && message.hasOwnProperty("head"))
                            object.head = $root.trpc.qpay.homepage2.Head.toObject(message.head, options);
                        return object;
                    };
    
                    /**
                     * Converts this GetHomepageReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetHomepageReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetHomepageReq
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetHomepageReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetHomepageReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetHomepageReq";
                    };
    
                    return GetHomepageReq;
                })();
    
                homepage2.GetHomepageRsp = (function() {
    
                    /**
                     * Properties of a GetHomepageRsp.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetHomepageRsp
                     * @property {Array.<trpc.qpay.homepage2.IAppInfo>|null} [topApps] GetHomepageRsp topApps
                     * @property {Array.<trpc.qpay.homepage2.IAppInfo>|null} [apps] GetHomepageRsp apps
                     * @property {Array.<trpc.qpay.homepage2.IBelt>|null} [belts] GetHomepageRsp belts
                     * @property {Array.<trpc.qpay.homepage2.IVirtualAsset>|null} [assets] GetHomepageRsp assets
                     * @property {trpc.qpay.homepage2.IDeclaim|null} [declaim] GetHomepageRsp declaim
                     * @property {trpc.qpay.homepage2.IH5|null} [h5] GetHomepageRsp h5
                     * @property {Array.<trpc.qpay.homepage2.IVirtualEntity>|null} [virtualEntities] GetHomepageRsp virtualEntities
                     * @property {trpc.qpay.homepage2.IControl|null} [control] GetHomepageRsp control
                     * @property {Array.<trpc.qpay.homepage2.IAppInfo>|null} [operationApps] GetHomepageRsp operationApps
                     */
    
                    /**
                     * Constructs a new GetHomepageRsp.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetHomepageRsp.
                     * @implements IGetHomepageRsp
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetHomepageRsp=} [properties] Properties to set
                     */
                    function GetHomepageRsp(properties) {
                        this.topApps = [];
                        this.apps = [];
                        this.belts = [];
                        this.assets = [];
                        this.virtualEntities = [];
                        this.operationApps = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetHomepageRsp topApps.
                     * @member {Array.<trpc.qpay.homepage2.IAppInfo>} topApps
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     */
                    GetHomepageRsp.prototype.topApps = $util.emptyArray;
    
                    /**
                     * GetHomepageRsp apps.
                     * @member {Array.<trpc.qpay.homepage2.IAppInfo>} apps
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     */
                    GetHomepageRsp.prototype.apps = $util.emptyArray;
    
                    /**
                     * GetHomepageRsp belts.
                     * @member {Array.<trpc.qpay.homepage2.IBelt>} belts
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     */
                    GetHomepageRsp.prototype.belts = $util.emptyArray;
    
                    /**
                     * GetHomepageRsp assets.
                     * @member {Array.<trpc.qpay.homepage2.IVirtualAsset>} assets
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     */
                    GetHomepageRsp.prototype.assets = $util.emptyArray;
    
                    /**
                     * GetHomepageRsp declaim.
                     * @member {trpc.qpay.homepage2.IDeclaim|null|undefined} declaim
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     */
                    GetHomepageRsp.prototype.declaim = null;
    
                    /**
                     * GetHomepageRsp h5.
                     * @member {trpc.qpay.homepage2.IH5|null|undefined} h5
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     */
                    GetHomepageRsp.prototype.h5 = null;
    
                    /**
                     * GetHomepageRsp virtualEntities.
                     * @member {Array.<trpc.qpay.homepage2.IVirtualEntity>} virtualEntities
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     */
                    GetHomepageRsp.prototype.virtualEntities = $util.emptyArray;
    
                    /**
                     * GetHomepageRsp control.
                     * @member {trpc.qpay.homepage2.IControl|null|undefined} control
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     */
                    GetHomepageRsp.prototype.control = null;
    
                    /**
                     * GetHomepageRsp operationApps.
                     * @member {Array.<trpc.qpay.homepage2.IAppInfo>} operationApps
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     */
                    GetHomepageRsp.prototype.operationApps = $util.emptyArray;
    
                    /**
                     * Creates a new GetHomepageRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageRsp=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetHomepageRsp} GetHomepageRsp instance
                     */
                    GetHomepageRsp.create = function create(properties) {
                        return new GetHomepageRsp(properties);
                    };
    
                    /**
                     * Encodes the specified GetHomepageRsp message. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageRsp} message GetHomepageRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetHomepageRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.topApps != null && message.topApps.length)
                            for (var i = 0; i < message.topApps.length; ++i)
                                $root.trpc.qpay.homepage2.AppInfo.encode(message.topApps[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        if (message.apps != null && message.apps.length)
                            for (var i = 0; i < message.apps.length; ++i)
                                $root.trpc.qpay.homepage2.AppInfo.encode(message.apps[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
                        if (message.belts != null && message.belts.length)
                            for (var i = 0; i < message.belts.length; ++i)
                                $root.trpc.qpay.homepage2.Belt.encode(message.belts[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
                        if (message.assets != null && message.assets.length)
                            for (var i = 0; i < message.assets.length; ++i)
                                $root.trpc.qpay.homepage2.VirtualAsset.encode(message.assets[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
                        if (message.declaim != null && Object.hasOwnProperty.call(message, "declaim"))
                            $root.trpc.qpay.homepage2.Declaim.encode(message.declaim, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
                        if (message.h5 != null && Object.hasOwnProperty.call(message, "h5"))
                            $root.trpc.qpay.homepage2.H5.encode(message.h5, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
                        if (message.virtualEntities != null && message.virtualEntities.length)
                            for (var i = 0; i < message.virtualEntities.length; ++i)
                                $root.trpc.qpay.homepage2.VirtualEntity.encode(message.virtualEntities[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
                        if (message.control != null && Object.hasOwnProperty.call(message, "control"))
                            $root.trpc.qpay.homepage2.Control.encode(message.control, writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
                        if (message.operationApps != null && message.operationApps.length)
                            for (var i = 0; i < message.operationApps.length; ++i)
                                $root.trpc.qpay.homepage2.AppInfo.encode(message.operationApps[i], writer.uint32(/* id 10, wireType 2 =*/82).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetHomepageRsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageRsp} message GetHomepageRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetHomepageRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetHomepageRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetHomepageRsp} GetHomepageRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetHomepageRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetHomepageRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    if (!(message.topApps && message.topApps.length))
                                        message.topApps = [];
                                    message.topApps.push($root.trpc.qpay.homepage2.AppInfo.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 2: {
                                    if (!(message.apps && message.apps.length))
                                        message.apps = [];
                                    message.apps.push($root.trpc.qpay.homepage2.AppInfo.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 3: {
                                    if (!(message.belts && message.belts.length))
                                        message.belts = [];
                                    message.belts.push($root.trpc.qpay.homepage2.Belt.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 4: {
                                    if (!(message.assets && message.assets.length))
                                        message.assets = [];
                                    message.assets.push($root.trpc.qpay.homepage2.VirtualAsset.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 5: {
                                    message.declaim = $root.trpc.qpay.homepage2.Declaim.decode(reader, reader.uint32());
                                    break;
                                }
                            case 7: {
                                    message.h5 = $root.trpc.qpay.homepage2.H5.decode(reader, reader.uint32());
                                    break;
                                }
                            case 8: {
                                    if (!(message.virtualEntities && message.virtualEntities.length))
                                        message.virtualEntities = [];
                                    message.virtualEntities.push($root.trpc.qpay.homepage2.VirtualEntity.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 9: {
                                    message.control = $root.trpc.qpay.homepage2.Control.decode(reader, reader.uint32());
                                    break;
                                }
                            case 10: {
                                    if (!(message.operationApps && message.operationApps.length))
                                        message.operationApps = [];
                                    message.operationApps.push($root.trpc.qpay.homepage2.AppInfo.decode(reader, reader.uint32()));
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
                     * Decodes a GetHomepageRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetHomepageRsp} GetHomepageRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetHomepageRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetHomepageRsp message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetHomepageRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.topApps != null && message.hasOwnProperty("topApps")) {
                            if (!Array.isArray(message.topApps))
                                return "topApps: array expected";
                            for (var i = 0; i < message.topApps.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.AppInfo.verify(message.topApps[i]);
                                if (error)
                                    return "topApps." + error;
                            }
                        }
                        if (message.apps != null && message.hasOwnProperty("apps")) {
                            if (!Array.isArray(message.apps))
                                return "apps: array expected";
                            for (var i = 0; i < message.apps.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.AppInfo.verify(message.apps[i]);
                                if (error)
                                    return "apps." + error;
                            }
                        }
                        if (message.belts != null && message.hasOwnProperty("belts")) {
                            if (!Array.isArray(message.belts))
                                return "belts: array expected";
                            for (var i = 0; i < message.belts.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.Belt.verify(message.belts[i]);
                                if (error)
                                    return "belts." + error;
                            }
                        }
                        if (message.assets != null && message.hasOwnProperty("assets")) {
                            if (!Array.isArray(message.assets))
                                return "assets: array expected";
                            for (var i = 0; i < message.assets.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.VirtualAsset.verify(message.assets[i]);
                                if (error)
                                    return "assets." + error;
                            }
                        }
                        if (message.declaim != null && message.hasOwnProperty("declaim")) {
                            var error = $root.trpc.qpay.homepage2.Declaim.verify(message.declaim);
                            if (error)
                                return "declaim." + error;
                        }
                        if (message.h5 != null && message.hasOwnProperty("h5")) {
                            var error = $root.trpc.qpay.homepage2.H5.verify(message.h5);
                            if (error)
                                return "h5." + error;
                        }
                        if (message.virtualEntities != null && message.hasOwnProperty("virtualEntities")) {
                            if (!Array.isArray(message.virtualEntities))
                                return "virtualEntities: array expected";
                            for (var i = 0; i < message.virtualEntities.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.VirtualEntity.verify(message.virtualEntities[i]);
                                if (error)
                                    return "virtualEntities." + error;
                            }
                        }
                        if (message.control != null && message.hasOwnProperty("control")) {
                            var error = $root.trpc.qpay.homepage2.Control.verify(message.control);
                            if (error)
                                return "control." + error;
                        }
                        if (message.operationApps != null && message.hasOwnProperty("operationApps")) {
                            if (!Array.isArray(message.operationApps))
                                return "operationApps: array expected";
                            for (var i = 0; i < message.operationApps.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.AppInfo.verify(message.operationApps[i]);
                                if (error)
                                    return "operationApps." + error;
                            }
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetHomepageRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetHomepageRsp} GetHomepageRsp
                     */
                    GetHomepageRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetHomepageRsp)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetHomepageRsp();
                        if (object.topApps) {
                            if (!Array.isArray(object.topApps))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.topApps: array expected");
                            message.topApps = [];
                            for (var i = 0; i < object.topApps.length; ++i) {
                                if (typeof object.topApps[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.topApps: object expected");
                                message.topApps[i] = $root.trpc.qpay.homepage2.AppInfo.fromObject(object.topApps[i]);
                            }
                        }
                        if (object.apps) {
                            if (!Array.isArray(object.apps))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.apps: array expected");
                            message.apps = [];
                            for (var i = 0; i < object.apps.length; ++i) {
                                if (typeof object.apps[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.apps: object expected");
                                message.apps[i] = $root.trpc.qpay.homepage2.AppInfo.fromObject(object.apps[i]);
                            }
                        }
                        if (object.belts) {
                            if (!Array.isArray(object.belts))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.belts: array expected");
                            message.belts = [];
                            for (var i = 0; i < object.belts.length; ++i) {
                                if (typeof object.belts[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.belts: object expected");
                                message.belts[i] = $root.trpc.qpay.homepage2.Belt.fromObject(object.belts[i]);
                            }
                        }
                        if (object.assets) {
                            if (!Array.isArray(object.assets))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.assets: array expected");
                            message.assets = [];
                            for (var i = 0; i < object.assets.length; ++i) {
                                if (typeof object.assets[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.assets: object expected");
                                message.assets[i] = $root.trpc.qpay.homepage2.VirtualAsset.fromObject(object.assets[i]);
                            }
                        }
                        if (object.declaim != null) {
                            if (typeof object.declaim !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.declaim: object expected");
                            message.declaim = $root.trpc.qpay.homepage2.Declaim.fromObject(object.declaim);
                        }
                        if (object.h5 != null) {
                            if (typeof object.h5 !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.h5: object expected");
                            message.h5 = $root.trpc.qpay.homepage2.H5.fromObject(object.h5);
                        }
                        if (object.virtualEntities) {
                            if (!Array.isArray(object.virtualEntities))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.virtualEntities: array expected");
                            message.virtualEntities = [];
                            for (var i = 0; i < object.virtualEntities.length; ++i) {
                                if (typeof object.virtualEntities[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.virtualEntities: object expected");
                                message.virtualEntities[i] = $root.trpc.qpay.homepage2.VirtualEntity.fromObject(object.virtualEntities[i]);
                            }
                        }
                        if (object.control != null) {
                            if (typeof object.control !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.control: object expected");
                            message.control = $root.trpc.qpay.homepage2.Control.fromObject(object.control);
                        }
                        if (object.operationApps) {
                            if (!Array.isArray(object.operationApps))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.operationApps: array expected");
                            message.operationApps = [];
                            for (var i = 0; i < object.operationApps.length; ++i) {
                                if (typeof object.operationApps[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageRsp.operationApps: object expected");
                                message.operationApps[i] = $root.trpc.qpay.homepage2.AppInfo.fromObject(object.operationApps[i]);
                            }
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetHomepageRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @static
                     * @param {trpc.qpay.homepage2.GetHomepageRsp} message GetHomepageRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetHomepageRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults) {
                            object.topApps = [];
                            object.apps = [];
                            object.belts = [];
                            object.assets = [];
                            object.virtualEntities = [];
                            object.operationApps = [];
                        }
                        if (options.defaults) {
                            object.declaim = null;
                            object.h5 = null;
                            object.control = null;
                        }
                        if (message.topApps && message.topApps.length) {
                            object.topApps = [];
                            for (var j = 0; j < message.topApps.length; ++j)
                                object.topApps[j] = $root.trpc.qpay.homepage2.AppInfo.toObject(message.topApps[j], options);
                        }
                        if (message.apps && message.apps.length) {
                            object.apps = [];
                            for (var j = 0; j < message.apps.length; ++j)
                                object.apps[j] = $root.trpc.qpay.homepage2.AppInfo.toObject(message.apps[j], options);
                        }
                        if (message.belts && message.belts.length) {
                            object.belts = [];
                            for (var j = 0; j < message.belts.length; ++j)
                                object.belts[j] = $root.trpc.qpay.homepage2.Belt.toObject(message.belts[j], options);
                        }
                        if (message.assets && message.assets.length) {
                            object.assets = [];
                            for (var j = 0; j < message.assets.length; ++j)
                                object.assets[j] = $root.trpc.qpay.homepage2.VirtualAsset.toObject(message.assets[j], options);
                        }
                        if (message.declaim != null && message.hasOwnProperty("declaim"))
                            object.declaim = $root.trpc.qpay.homepage2.Declaim.toObject(message.declaim, options);
                        if (message.h5 != null && message.hasOwnProperty("h5"))
                            object.h5 = $root.trpc.qpay.homepage2.H5.toObject(message.h5, options);
                        if (message.virtualEntities && message.virtualEntities.length) {
                            object.virtualEntities = [];
                            for (var j = 0; j < message.virtualEntities.length; ++j)
                                object.virtualEntities[j] = $root.trpc.qpay.homepage2.VirtualEntity.toObject(message.virtualEntities[j], options);
                        }
                        if (message.control != null && message.hasOwnProperty("control"))
                            object.control = $root.trpc.qpay.homepage2.Control.toObject(message.control, options);
                        if (message.operationApps && message.operationApps.length) {
                            object.operationApps = [];
                            for (var j = 0; j < message.operationApps.length; ++j)
                                object.operationApps[j] = $root.trpc.qpay.homepage2.AppInfo.toObject(message.operationApps[j], options);
                        }
                        return object;
                    };
    
                    /**
                     * Converts this GetHomepageRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetHomepageRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetHomepageRsp
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetHomepageRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetHomepageRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetHomepageRsp";
                    };
    
                    return GetHomepageRsp;
                })();
    
                homepage2.GetHomepageV2Req = (function() {
    
                    /**
                     * Properties of a GetHomepageV2Req.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetHomepageV2Req
                     * @property {trpc.qpay.homepage2.IHead|null} [head] GetHomepageV2Req head
                     */
    
                    /**
                     * Constructs a new GetHomepageV2Req.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetHomepageV2Req.
                     * @implements IGetHomepageV2Req
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetHomepageV2Req=} [properties] Properties to set
                     */
                    function GetHomepageV2Req(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetHomepageV2Req head.
                     * @member {trpc.qpay.homepage2.IHead|null|undefined} head
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @instance
                     */
                    GetHomepageV2Req.prototype.head = null;
    
                    /**
                     * Creates a new GetHomepageV2Req instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageV2Req=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetHomepageV2Req} GetHomepageV2Req instance
                     */
                    GetHomepageV2Req.create = function create(properties) {
                        return new GetHomepageV2Req(properties);
                    };
    
                    /**
                     * Encodes the specified GetHomepageV2Req message. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageV2Req.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageV2Req} message GetHomepageV2Req message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetHomepageV2Req.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                            $root.trpc.qpay.homepage2.Head.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetHomepageV2Req message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageV2Req.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageV2Req} message GetHomepageV2Req message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetHomepageV2Req.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetHomepageV2Req message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetHomepageV2Req} GetHomepageV2Req
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetHomepageV2Req.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetHomepageV2Req();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.head = $root.trpc.qpay.homepage2.Head.decode(reader, reader.uint32());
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
                     * Decodes a GetHomepageV2Req message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetHomepageV2Req} GetHomepageV2Req
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetHomepageV2Req.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetHomepageV2Req message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetHomepageV2Req.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.head != null && message.hasOwnProperty("head")) {
                            var error = $root.trpc.qpay.homepage2.Head.verify(message.head);
                            if (error)
                                return "head." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetHomepageV2Req message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetHomepageV2Req} GetHomepageV2Req
                     */
                    GetHomepageV2Req.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetHomepageV2Req)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetHomepageV2Req();
                        if (object.head != null) {
                            if (typeof object.head !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Req.head: object expected");
                            message.head = $root.trpc.qpay.homepage2.Head.fromObject(object.head);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetHomepageV2Req message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @static
                     * @param {trpc.qpay.homepage2.GetHomepageV2Req} message GetHomepageV2Req
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetHomepageV2Req.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            object.head = null;
                        if (message.head != null && message.hasOwnProperty("head"))
                            object.head = $root.trpc.qpay.homepage2.Head.toObject(message.head, options);
                        return object;
                    };
    
                    /**
                     * Converts this GetHomepageV2Req to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetHomepageV2Req.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetHomepageV2Req
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Req
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetHomepageV2Req.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetHomepageV2Req";
                    };
    
                    return GetHomepageV2Req;
                })();
    
                homepage2.GetHomepageV2Rsp = (function() {
    
                    /**
                     * Properties of a GetHomepageV2Rsp.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetHomepageV2Rsp
                     * @property {trpc.qpay.homepage2.IAppInfo|null} [payCodeApp] GetHomepageV2Rsp payCodeApp
                     * @property {Array.<trpc.qpay.homepage2.IAppInfo>|null} [topApps] GetHomepageV2Rsp topApps
                     * @property {Array.<trpc.qpay.homepage2.IVirtualAsset>|null} [assets] GetHomepageV2Rsp assets
                     * @property {trpc.qpay.homepage2.IAppGroup|null} [financeAppGroup] GetHomepageV2Rsp financeAppGroup
                     * @property {trpc.qpay.homepage2.IAppGroup|null} [lifeAppGroup] GetHomepageV2Rsp lifeAppGroup
                     * @property {Array.<trpc.qpay.homepage2.IBelt>|null} [belts] GetHomepageV2Rsp belts
                     * @property {trpc.qpay.homepage2.IDeclaim|null} [declaim] GetHomepageV2Rsp declaim
                     * @property {trpc.qpay.homepage2.IH5|null} [h5] GetHomepageV2Rsp h5
                     * @property {Array.<trpc.qpay.homepage2.IVirtualEntity>|null} [virtualEntities] GetHomepageV2Rsp virtualEntities
                     * @property {Array.<trpc.qpay.homepage2.IRedDot>|null} [redDots] GetHomepageV2Rsp redDots
                     */
    
                    /**
                     * Constructs a new GetHomepageV2Rsp.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetHomepageV2Rsp.
                     * @implements IGetHomepageV2Rsp
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetHomepageV2Rsp=} [properties] Properties to set
                     */
                    function GetHomepageV2Rsp(properties) {
                        this.topApps = [];
                        this.assets = [];
                        this.belts = [];
                        this.virtualEntities = [];
                        this.redDots = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetHomepageV2Rsp payCodeApp.
                     * @member {trpc.qpay.homepage2.IAppInfo|null|undefined} payCodeApp
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.payCodeApp = null;
    
                    /**
                     * GetHomepageV2Rsp topApps.
                     * @member {Array.<trpc.qpay.homepage2.IAppInfo>} topApps
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.topApps = $util.emptyArray;
    
                    /**
                     * GetHomepageV2Rsp assets.
                     * @member {Array.<trpc.qpay.homepage2.IVirtualAsset>} assets
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.assets = $util.emptyArray;
    
                    /**
                     * GetHomepageV2Rsp financeAppGroup.
                     * @member {trpc.qpay.homepage2.IAppGroup|null|undefined} financeAppGroup
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.financeAppGroup = null;
    
                    /**
                     * GetHomepageV2Rsp lifeAppGroup.
                     * @member {trpc.qpay.homepage2.IAppGroup|null|undefined} lifeAppGroup
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.lifeAppGroup = null;
    
                    /**
                     * GetHomepageV2Rsp belts.
                     * @member {Array.<trpc.qpay.homepage2.IBelt>} belts
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.belts = $util.emptyArray;
    
                    /**
                     * GetHomepageV2Rsp declaim.
                     * @member {trpc.qpay.homepage2.IDeclaim|null|undefined} declaim
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.declaim = null;
    
                    /**
                     * GetHomepageV2Rsp h5.
                     * @member {trpc.qpay.homepage2.IH5|null|undefined} h5
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.h5 = null;
    
                    /**
                     * GetHomepageV2Rsp virtualEntities.
                     * @member {Array.<trpc.qpay.homepage2.IVirtualEntity>} virtualEntities
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.virtualEntities = $util.emptyArray;
    
                    /**
                     * GetHomepageV2Rsp redDots.
                     * @member {Array.<trpc.qpay.homepage2.IRedDot>} redDots
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     */
                    GetHomepageV2Rsp.prototype.redDots = $util.emptyArray;
    
                    /**
                     * Creates a new GetHomepageV2Rsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageV2Rsp=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetHomepageV2Rsp} GetHomepageV2Rsp instance
                     */
                    GetHomepageV2Rsp.create = function create(properties) {
                        return new GetHomepageV2Rsp(properties);
                    };
    
                    /**
                     * Encodes the specified GetHomepageV2Rsp message. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageV2Rsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageV2Rsp} message GetHomepageV2Rsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetHomepageV2Rsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.payCodeApp != null && Object.hasOwnProperty.call(message, "payCodeApp"))
                            $root.trpc.qpay.homepage2.AppInfo.encode(message.payCodeApp, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        if (message.topApps != null && message.topApps.length)
                            for (var i = 0; i < message.topApps.length; ++i)
                                $root.trpc.qpay.homepage2.AppInfo.encode(message.topApps[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
                        if (message.assets != null && message.assets.length)
                            for (var i = 0; i < message.assets.length; ++i)
                                $root.trpc.qpay.homepage2.VirtualAsset.encode(message.assets[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
                        if (message.financeAppGroup != null && Object.hasOwnProperty.call(message, "financeAppGroup"))
                            $root.trpc.qpay.homepage2.AppGroup.encode(message.financeAppGroup, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
                        if (message.lifeAppGroup != null && Object.hasOwnProperty.call(message, "lifeAppGroup"))
                            $root.trpc.qpay.homepage2.AppGroup.encode(message.lifeAppGroup, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
                        if (message.belts != null && message.belts.length)
                            for (var i = 0; i < message.belts.length; ++i)
                                $root.trpc.qpay.homepage2.Belt.encode(message.belts[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
                        if (message.declaim != null && Object.hasOwnProperty.call(message, "declaim"))
                            $root.trpc.qpay.homepage2.Declaim.encode(message.declaim, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
                        if (message.h5 != null && Object.hasOwnProperty.call(message, "h5"))
                            $root.trpc.qpay.homepage2.H5.encode(message.h5, writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
                        if (message.virtualEntities != null && message.virtualEntities.length)
                            for (var i = 0; i < message.virtualEntities.length; ++i)
                                $root.trpc.qpay.homepage2.VirtualEntity.encode(message.virtualEntities[i], writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
                        if (message.redDots != null && message.redDots.length)
                            for (var i = 0; i < message.redDots.length; ++i)
                                $root.trpc.qpay.homepage2.RedDot.encode(message.redDots[i], writer.uint32(/* id 10, wireType 2 =*/82).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetHomepageV2Rsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetHomepageV2Rsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetHomepageV2Rsp} message GetHomepageV2Rsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetHomepageV2Rsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetHomepageV2Rsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetHomepageV2Rsp} GetHomepageV2Rsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetHomepageV2Rsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetHomepageV2Rsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.payCodeApp = $root.trpc.qpay.homepage2.AppInfo.decode(reader, reader.uint32());
                                    break;
                                }
                            case 2: {
                                    if (!(message.topApps && message.topApps.length))
                                        message.topApps = [];
                                    message.topApps.push($root.trpc.qpay.homepage2.AppInfo.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 3: {
                                    if (!(message.assets && message.assets.length))
                                        message.assets = [];
                                    message.assets.push($root.trpc.qpay.homepage2.VirtualAsset.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 4: {
                                    message.financeAppGroup = $root.trpc.qpay.homepage2.AppGroup.decode(reader, reader.uint32());
                                    break;
                                }
                            case 5: {
                                    message.lifeAppGroup = $root.trpc.qpay.homepage2.AppGroup.decode(reader, reader.uint32());
                                    break;
                                }
                            case 6: {
                                    if (!(message.belts && message.belts.length))
                                        message.belts = [];
                                    message.belts.push($root.trpc.qpay.homepage2.Belt.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 7: {
                                    message.declaim = $root.trpc.qpay.homepage2.Declaim.decode(reader, reader.uint32());
                                    break;
                                }
                            case 8: {
                                    message.h5 = $root.trpc.qpay.homepage2.H5.decode(reader, reader.uint32());
                                    break;
                                }
                            case 9: {
                                    if (!(message.virtualEntities && message.virtualEntities.length))
                                        message.virtualEntities = [];
                                    message.virtualEntities.push($root.trpc.qpay.homepage2.VirtualEntity.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 10: {
                                    if (!(message.redDots && message.redDots.length))
                                        message.redDots = [];
                                    message.redDots.push($root.trpc.qpay.homepage2.RedDot.decode(reader, reader.uint32()));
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
                     * Decodes a GetHomepageV2Rsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetHomepageV2Rsp} GetHomepageV2Rsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetHomepageV2Rsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetHomepageV2Rsp message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetHomepageV2Rsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.payCodeApp != null && message.hasOwnProperty("payCodeApp")) {
                            var error = $root.trpc.qpay.homepage2.AppInfo.verify(message.payCodeApp);
                            if (error)
                                return "payCodeApp." + error;
                        }
                        if (message.topApps != null && message.hasOwnProperty("topApps")) {
                            if (!Array.isArray(message.topApps))
                                return "topApps: array expected";
                            for (var i = 0; i < message.topApps.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.AppInfo.verify(message.topApps[i]);
                                if (error)
                                    return "topApps." + error;
                            }
                        }
                        if (message.assets != null && message.hasOwnProperty("assets")) {
                            if (!Array.isArray(message.assets))
                                return "assets: array expected";
                            for (var i = 0; i < message.assets.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.VirtualAsset.verify(message.assets[i]);
                                if (error)
                                    return "assets." + error;
                            }
                        }
                        if (message.financeAppGroup != null && message.hasOwnProperty("financeAppGroup")) {
                            var error = $root.trpc.qpay.homepage2.AppGroup.verify(message.financeAppGroup);
                            if (error)
                                return "financeAppGroup." + error;
                        }
                        if (message.lifeAppGroup != null && message.hasOwnProperty("lifeAppGroup")) {
                            var error = $root.trpc.qpay.homepage2.AppGroup.verify(message.lifeAppGroup);
                            if (error)
                                return "lifeAppGroup." + error;
                        }
                        if (message.belts != null && message.hasOwnProperty("belts")) {
                            if (!Array.isArray(message.belts))
                                return "belts: array expected";
                            for (var i = 0; i < message.belts.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.Belt.verify(message.belts[i]);
                                if (error)
                                    return "belts." + error;
                            }
                        }
                        if (message.declaim != null && message.hasOwnProperty("declaim")) {
                            var error = $root.trpc.qpay.homepage2.Declaim.verify(message.declaim);
                            if (error)
                                return "declaim." + error;
                        }
                        if (message.h5 != null && message.hasOwnProperty("h5")) {
                            var error = $root.trpc.qpay.homepage2.H5.verify(message.h5);
                            if (error)
                                return "h5." + error;
                        }
                        if (message.virtualEntities != null && message.hasOwnProperty("virtualEntities")) {
                            if (!Array.isArray(message.virtualEntities))
                                return "virtualEntities: array expected";
                            for (var i = 0; i < message.virtualEntities.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.VirtualEntity.verify(message.virtualEntities[i]);
                                if (error)
                                    return "virtualEntities." + error;
                            }
                        }
                        if (message.redDots != null && message.hasOwnProperty("redDots")) {
                            if (!Array.isArray(message.redDots))
                                return "redDots: array expected";
                            for (var i = 0; i < message.redDots.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.RedDot.verify(message.redDots[i]);
                                if (error)
                                    return "redDots." + error;
                            }
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetHomepageV2Rsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetHomepageV2Rsp} GetHomepageV2Rsp
                     */
                    GetHomepageV2Rsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetHomepageV2Rsp)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetHomepageV2Rsp();
                        if (object.payCodeApp != null) {
                            if (typeof object.payCodeApp !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.payCodeApp: object expected");
                            message.payCodeApp = $root.trpc.qpay.homepage2.AppInfo.fromObject(object.payCodeApp);
                        }
                        if (object.topApps) {
                            if (!Array.isArray(object.topApps))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.topApps: array expected");
                            message.topApps = [];
                            for (var i = 0; i < object.topApps.length; ++i) {
                                if (typeof object.topApps[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.topApps: object expected");
                                message.topApps[i] = $root.trpc.qpay.homepage2.AppInfo.fromObject(object.topApps[i]);
                            }
                        }
                        if (object.assets) {
                            if (!Array.isArray(object.assets))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.assets: array expected");
                            message.assets = [];
                            for (var i = 0; i < object.assets.length; ++i) {
                                if (typeof object.assets[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.assets: object expected");
                                message.assets[i] = $root.trpc.qpay.homepage2.VirtualAsset.fromObject(object.assets[i]);
                            }
                        }
                        if (object.financeAppGroup != null) {
                            if (typeof object.financeAppGroup !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.financeAppGroup: object expected");
                            message.financeAppGroup = $root.trpc.qpay.homepage2.AppGroup.fromObject(object.financeAppGroup);
                        }
                        if (object.lifeAppGroup != null) {
                            if (typeof object.lifeAppGroup !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.lifeAppGroup: object expected");
                            message.lifeAppGroup = $root.trpc.qpay.homepage2.AppGroup.fromObject(object.lifeAppGroup);
                        }
                        if (object.belts) {
                            if (!Array.isArray(object.belts))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.belts: array expected");
                            message.belts = [];
                            for (var i = 0; i < object.belts.length; ++i) {
                                if (typeof object.belts[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.belts: object expected");
                                message.belts[i] = $root.trpc.qpay.homepage2.Belt.fromObject(object.belts[i]);
                            }
                        }
                        if (object.declaim != null) {
                            if (typeof object.declaim !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.declaim: object expected");
                            message.declaim = $root.trpc.qpay.homepage2.Declaim.fromObject(object.declaim);
                        }
                        if (object.h5 != null) {
                            if (typeof object.h5 !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.h5: object expected");
                            message.h5 = $root.trpc.qpay.homepage2.H5.fromObject(object.h5);
                        }
                        if (object.virtualEntities) {
                            if (!Array.isArray(object.virtualEntities))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.virtualEntities: array expected");
                            message.virtualEntities = [];
                            for (var i = 0; i < object.virtualEntities.length; ++i) {
                                if (typeof object.virtualEntities[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.virtualEntities: object expected");
                                message.virtualEntities[i] = $root.trpc.qpay.homepage2.VirtualEntity.fromObject(object.virtualEntities[i]);
                            }
                        }
                        if (object.redDots) {
                            if (!Array.isArray(object.redDots))
                                throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.redDots: array expected");
                            message.redDots = [];
                            for (var i = 0; i < object.redDots.length; ++i) {
                                if (typeof object.redDots[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetHomepageV2Rsp.redDots: object expected");
                                message.redDots[i] = $root.trpc.qpay.homepage2.RedDot.fromObject(object.redDots[i]);
                            }
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetHomepageV2Rsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @static
                     * @param {trpc.qpay.homepage2.GetHomepageV2Rsp} message GetHomepageV2Rsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetHomepageV2Rsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults) {
                            object.topApps = [];
                            object.assets = [];
                            object.belts = [];
                            object.virtualEntities = [];
                            object.redDots = [];
                        }
                        if (options.defaults) {
                            object.payCodeApp = null;
                            object.financeAppGroup = null;
                            object.lifeAppGroup = null;
                            object.declaim = null;
                            object.h5 = null;
                        }
                        if (message.payCodeApp != null && message.hasOwnProperty("payCodeApp"))
                            object.payCodeApp = $root.trpc.qpay.homepage2.AppInfo.toObject(message.payCodeApp, options);
                        if (message.topApps && message.topApps.length) {
                            object.topApps = [];
                            for (var j = 0; j < message.topApps.length; ++j)
                                object.topApps[j] = $root.trpc.qpay.homepage2.AppInfo.toObject(message.topApps[j], options);
                        }
                        if (message.assets && message.assets.length) {
                            object.assets = [];
                            for (var j = 0; j < message.assets.length; ++j)
                                object.assets[j] = $root.trpc.qpay.homepage2.VirtualAsset.toObject(message.assets[j], options);
                        }
                        if (message.financeAppGroup != null && message.hasOwnProperty("financeAppGroup"))
                            object.financeAppGroup = $root.trpc.qpay.homepage2.AppGroup.toObject(message.financeAppGroup, options);
                        if (message.lifeAppGroup != null && message.hasOwnProperty("lifeAppGroup"))
                            object.lifeAppGroup = $root.trpc.qpay.homepage2.AppGroup.toObject(message.lifeAppGroup, options);
                        if (message.belts && message.belts.length) {
                            object.belts = [];
                            for (var j = 0; j < message.belts.length; ++j)
                                object.belts[j] = $root.trpc.qpay.homepage2.Belt.toObject(message.belts[j], options);
                        }
                        if (message.declaim != null && message.hasOwnProperty("declaim"))
                            object.declaim = $root.trpc.qpay.homepage2.Declaim.toObject(message.declaim, options);
                        if (message.h5 != null && message.hasOwnProperty("h5"))
                            object.h5 = $root.trpc.qpay.homepage2.H5.toObject(message.h5, options);
                        if (message.virtualEntities && message.virtualEntities.length) {
                            object.virtualEntities = [];
                            for (var j = 0; j < message.virtualEntities.length; ++j)
                                object.virtualEntities[j] = $root.trpc.qpay.homepage2.VirtualEntity.toObject(message.virtualEntities[j], options);
                        }
                        if (message.redDots && message.redDots.length) {
                            object.redDots = [];
                            for (var j = 0; j < message.redDots.length; ++j)
                                object.redDots[j] = $root.trpc.qpay.homepage2.RedDot.toObject(message.redDots[j], options);
                        }
                        return object;
                    };
    
                    /**
                     * Converts this GetHomepageV2Rsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetHomepageV2Rsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetHomepageV2Rsp
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetHomepageV2Rsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetHomepageV2Rsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetHomepageV2Rsp";
                    };
    
                    return GetHomepageV2Rsp;
                })();
    
                homepage2.AppGroup = (function() {
    
                    /**
                     * Properties of an AppGroup.
                     * @memberof trpc.qpay.homepage2
                     * @interface IAppGroup
                     * @property {string|null} [title] AppGroup title
                     * @property {Array.<trpc.qpay.homepage2.IAppInfo>|null} [apps] AppGroup apps
                     */
    
                    /**
                     * Constructs a new AppGroup.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents an AppGroup.
                     * @implements IAppGroup
                     * @constructor
                     * @param {trpc.qpay.homepage2.IAppGroup=} [properties] Properties to set
                     */
                    function AppGroup(properties) {
                        this.apps = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * AppGroup title.
                     * @member {string} title
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @instance
                     */
                    AppGroup.prototype.title = "";
    
                    /**
                     * AppGroup apps.
                     * @member {Array.<trpc.qpay.homepage2.IAppInfo>} apps
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @instance
                     */
                    AppGroup.prototype.apps = $util.emptyArray;
    
                    /**
                     * Creates a new AppGroup instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @static
                     * @param {trpc.qpay.homepage2.IAppGroup=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.AppGroup} AppGroup instance
                     */
                    AppGroup.create = function create(properties) {
                        return new AppGroup(properties);
                    };
    
                    /**
                     * Encodes the specified AppGroup message. Does not implicitly {@link trpc.qpay.homepage2.AppGroup.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @static
                     * @param {trpc.qpay.homepage2.IAppGroup} message AppGroup message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    AppGroup.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.title != null && Object.hasOwnProperty.call(message, "title"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.title);
                        if (message.apps != null && message.apps.length)
                            for (var i = 0; i < message.apps.length; ++i)
                                $root.trpc.qpay.homepage2.AppInfo.encode(message.apps[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified AppGroup message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.AppGroup.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @static
                     * @param {trpc.qpay.homepage2.IAppGroup} message AppGroup message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    AppGroup.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes an AppGroup message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.AppGroup} AppGroup
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    AppGroup.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.AppGroup();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.title = reader.string();
                                    break;
                                }
                            case 2: {
                                    if (!(message.apps && message.apps.length))
                                        message.apps = [];
                                    message.apps.push($root.trpc.qpay.homepage2.AppInfo.decode(reader, reader.uint32()));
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
                     * Decodes an AppGroup message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.AppGroup} AppGroup
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    AppGroup.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies an AppGroup message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    AppGroup.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.title != null && message.hasOwnProperty("title"))
                            if (!$util.isString(message.title))
                                return "title: string expected";
                        if (message.apps != null && message.hasOwnProperty("apps")) {
                            if (!Array.isArray(message.apps))
                                return "apps: array expected";
                            for (var i = 0; i < message.apps.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.AppInfo.verify(message.apps[i]);
                                if (error)
                                    return "apps." + error;
                            }
                        }
                        return null;
                    };
    
                    /**
                     * Creates an AppGroup message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.AppGroup} AppGroup
                     */
                    AppGroup.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.AppGroup)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.AppGroup();
                        if (object.title != null)
                            message.title = String(object.title);
                        if (object.apps) {
                            if (!Array.isArray(object.apps))
                                throw TypeError(".trpc.qpay.homepage2.AppGroup.apps: array expected");
                            message.apps = [];
                            for (var i = 0; i < object.apps.length; ++i) {
                                if (typeof object.apps[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.AppGroup.apps: object expected");
                                message.apps[i] = $root.trpc.qpay.homepage2.AppInfo.fromObject(object.apps[i]);
                            }
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from an AppGroup message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @static
                     * @param {trpc.qpay.homepage2.AppGroup} message AppGroup
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    AppGroup.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults)
                            object.apps = [];
                        if (options.defaults)
                            object.title = "";
                        if (message.title != null && message.hasOwnProperty("title"))
                            object.title = message.title;
                        if (message.apps && message.apps.length) {
                            object.apps = [];
                            for (var j = 0; j < message.apps.length; ++j)
                                object.apps[j] = $root.trpc.qpay.homepage2.AppInfo.toObject(message.apps[j], options);
                        }
                        return object;
                    };
    
                    /**
                     * Converts this AppGroup to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    AppGroup.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for AppGroup
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.AppGroup
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    AppGroup.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.AppGroup";
                    };
    
                    return AppGroup;
                })();
    
                homepage2.ABTest = (function() {
    
                    /**
                     * Properties of a ABTest.
                     * @memberof trpc.qpay.homepage2
                     * @interface IABTest
                     * @property {string|null} [expName] ABTest expName
                     * @property {string|null} [expVersionKey] ABTest expVersionKey
                     * @property {string|null} [paramsJson] ABTest paramsJson
                     */
    
                    /**
                     * Constructs a new ABTest.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a ABTest.
                     * @implements IABTest
                     * @constructor
                     * @param {trpc.qpay.homepage2.IABTest=} [properties] Properties to set
                     */
                    function ABTest(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * ABTest expName.
                     * @member {string} expName
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @instance
                     */
                    ABTest.prototype.expName = "";
    
                    /**
                     * ABTest expVersionKey.
                     * @member {string} expVersionKey
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @instance
                     */
                    ABTest.prototype.expVersionKey = "";
    
                    /**
                     * ABTest paramsJson.
                     * @member {string} paramsJson
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @instance
                     */
                    ABTest.prototype.paramsJson = "";
    
                    /**
                     * Creates a new ABTest instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @static
                     * @param {trpc.qpay.homepage2.IABTest=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.ABTest} ABTest instance
                     */
                    ABTest.create = function create(properties) {
                        return new ABTest(properties);
                    };
    
                    /**
                     * Encodes the specified ABTest message. Does not implicitly {@link trpc.qpay.homepage2.ABTest.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @static
                     * @param {trpc.qpay.homepage2.IABTest} message ABTest message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ABTest.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.expName != null && Object.hasOwnProperty.call(message, "expName"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.expName);
                        if (message.expVersionKey != null && Object.hasOwnProperty.call(message, "expVersionKey"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.expVersionKey);
                        if (message.paramsJson != null && Object.hasOwnProperty.call(message, "paramsJson"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.paramsJson);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified ABTest message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.ABTest.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @static
                     * @param {trpc.qpay.homepage2.IABTest} message ABTest message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ABTest.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a ABTest message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.ABTest} ABTest
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ABTest.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.ABTest();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.expName = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.expVersionKey = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.paramsJson = reader.string();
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
                     * Decodes a ABTest message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.ABTest} ABTest
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ABTest.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a ABTest message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    ABTest.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.expName != null && message.hasOwnProperty("expName"))
                            if (!$util.isString(message.expName))
                                return "expName: string expected";
                        if (message.expVersionKey != null && message.hasOwnProperty("expVersionKey"))
                            if (!$util.isString(message.expVersionKey))
                                return "expVersionKey: string expected";
                        if (message.paramsJson != null && message.hasOwnProperty("paramsJson"))
                            if (!$util.isString(message.paramsJson))
                                return "paramsJson: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a ABTest message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.ABTest} ABTest
                     */
                    ABTest.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.ABTest)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.ABTest();
                        if (object.expName != null)
                            message.expName = String(object.expName);
                        if (object.expVersionKey != null)
                            message.expVersionKey = String(object.expVersionKey);
                        if (object.paramsJson != null)
                            message.paramsJson = String(object.paramsJson);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a ABTest message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @static
                     * @param {trpc.qpay.homepage2.ABTest} message ABTest
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    ABTest.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.expName = "";
                            object.expVersionKey = "";
                            object.paramsJson = "";
                        }
                        if (message.expName != null && message.hasOwnProperty("expName"))
                            object.expName = message.expName;
                        if (message.expVersionKey != null && message.hasOwnProperty("expVersionKey"))
                            object.expVersionKey = message.expVersionKey;
                        if (message.paramsJson != null && message.hasOwnProperty("paramsJson"))
                            object.paramsJson = message.paramsJson;
                        return object;
                    };
    
                    /**
                     * Converts this ABTest to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    ABTest.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for ABTest
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.ABTest
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    ABTest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.ABTest";
                    };
    
                    return ABTest;
                })();
    
                homepage2.Head = (function() {
    
                    /**
                     * Properties of a Head.
                     * @memberof trpc.qpay.homepage2
                     * @interface IHead
                     * @property {boolean|null} [qyySwitch] Head qyySwitch
                     * @property {boolean|null} [isYouthMode] Head isYouthMode
                     * @property {string|null} [phoneModel] Head phoneModel
                     * @property {number|null} [memorySize] Head memorySize
                     * @property {string|null} [cpuType] Head cpuType
                     * @property {number|null} [cpuMaxFreq] Head cpuMaxFreq
                     * @property {number|null} [cpuCoreNum] Head cpuCoreNum
                     * @property {Array.<trpc.qpay.homepage2.IABTest>|null} [abtest] Head abtest
                     * @property {boolean|null} [careModel] Head careModel
                     */
    
                    /**
                     * Constructs a new Head.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a Head.
                     * @implements IHead
                     * @constructor
                     * @param {trpc.qpay.homepage2.IHead=} [properties] Properties to set
                     */
                    function Head(properties) {
                        this.abtest = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * Head qyySwitch.
                     * @member {boolean} qyySwitch
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     */
                    Head.prototype.qyySwitch = false;
    
                    /**
                     * Head isYouthMode.
                     * @member {boolean} isYouthMode
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     */
                    Head.prototype.isYouthMode = false;
    
                    /**
                     * Head phoneModel.
                     * @member {string} phoneModel
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     */
                    Head.prototype.phoneModel = "";
    
                    /**
                     * Head memorySize.
                     * @member {number} memorySize
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     */
                    Head.prototype.memorySize = 0;
    
                    /**
                     * Head cpuType.
                     * @member {string} cpuType
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     */
                    Head.prototype.cpuType = "";
    
                    /**
                     * Head cpuMaxFreq.
                     * @member {number} cpuMaxFreq
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     */
                    Head.prototype.cpuMaxFreq = 0;
    
                    /**
                     * Head cpuCoreNum.
                     * @member {number} cpuCoreNum
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     */
                    Head.prototype.cpuCoreNum = 0;
    
                    /**
                     * Head abtest.
                     * @member {Array.<trpc.qpay.homepage2.IABTest>} abtest
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     */
                    Head.prototype.abtest = $util.emptyArray;
    
                    /**
                     * Head careModel.
                     * @member {boolean} careModel
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     */
                    Head.prototype.careModel = false;
    
                    /**
                     * Creates a new Head instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.Head
                     * @static
                     * @param {trpc.qpay.homepage2.IHead=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.Head} Head instance
                     */
                    Head.create = function create(properties) {
                        return new Head(properties);
                    };
    
                    /**
                     * Encodes the specified Head message. Does not implicitly {@link trpc.qpay.homepage2.Head.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.Head
                     * @static
                     * @param {trpc.qpay.homepage2.IHead} message Head message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Head.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.qyySwitch != null && Object.hasOwnProperty.call(message, "qyySwitch"))
                            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.qyySwitch);
                        if (message.isYouthMode != null && Object.hasOwnProperty.call(message, "isYouthMode"))
                            writer.uint32(/* id 2, wireType 0 =*/16).bool(message.isYouthMode);
                        if (message.phoneModel != null && Object.hasOwnProperty.call(message, "phoneModel"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.phoneModel);
                        if (message.memorySize != null && Object.hasOwnProperty.call(message, "memorySize"))
                            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.memorySize);
                        if (message.cpuType != null && Object.hasOwnProperty.call(message, "cpuType"))
                            writer.uint32(/* id 5, wireType 2 =*/42).string(message.cpuType);
                        if (message.cpuMaxFreq != null && Object.hasOwnProperty.call(message, "cpuMaxFreq"))
                            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.cpuMaxFreq);
                        if (message.cpuCoreNum != null && Object.hasOwnProperty.call(message, "cpuCoreNum"))
                            writer.uint32(/* id 7, wireType 0 =*/56).int32(message.cpuCoreNum);
                        if (message.abtest != null && message.abtest.length)
                            for (var i = 0; i < message.abtest.length; ++i)
                                $root.trpc.qpay.homepage2.ABTest.encode(message.abtest[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
                        if (message.careModel != null && Object.hasOwnProperty.call(message, "careModel"))
                            writer.uint32(/* id 9, wireType 0 =*/72).bool(message.careModel);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified Head message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Head.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.Head
                     * @static
                     * @param {trpc.qpay.homepage2.IHead} message Head message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Head.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a Head message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.Head
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.Head} Head
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Head.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.Head();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.qyySwitch = reader.bool();
                                    break;
                                }
                            case 2: {
                                    message.isYouthMode = reader.bool();
                                    break;
                                }
                            case 3: {
                                    message.phoneModel = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.memorySize = reader.int32();
                                    break;
                                }
                            case 5: {
                                    message.cpuType = reader.string();
                                    break;
                                }
                            case 6: {
                                    message.cpuMaxFreq = reader.int32();
                                    break;
                                }
                            case 7: {
                                    message.cpuCoreNum = reader.int32();
                                    break;
                                }
                            case 8: {
                                    if (!(message.abtest && message.abtest.length))
                                        message.abtest = [];
                                    message.abtest.push($root.trpc.qpay.homepage2.ABTest.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 9: {
                                    message.careModel = reader.bool();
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
                     * Decodes a Head message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.Head
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.Head} Head
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Head.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a Head message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.Head
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    Head.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.qyySwitch != null && message.hasOwnProperty("qyySwitch"))
                            if (typeof message.qyySwitch !== "boolean")
                                return "qyySwitch: boolean expected";
                        if (message.isYouthMode != null && message.hasOwnProperty("isYouthMode"))
                            if (typeof message.isYouthMode !== "boolean")
                                return "isYouthMode: boolean expected";
                        if (message.phoneModel != null && message.hasOwnProperty("phoneModel"))
                            if (!$util.isString(message.phoneModel))
                                return "phoneModel: string expected";
                        if (message.memorySize != null && message.hasOwnProperty("memorySize"))
                            if (!$util.isInteger(message.memorySize))
                                return "memorySize: integer expected";
                        if (message.cpuType != null && message.hasOwnProperty("cpuType"))
                            if (!$util.isString(message.cpuType))
                                return "cpuType: string expected";
                        if (message.cpuMaxFreq != null && message.hasOwnProperty("cpuMaxFreq"))
                            if (!$util.isInteger(message.cpuMaxFreq))
                                return "cpuMaxFreq: integer expected";
                        if (message.cpuCoreNum != null && message.hasOwnProperty("cpuCoreNum"))
                            if (!$util.isInteger(message.cpuCoreNum))
                                return "cpuCoreNum: integer expected";
                        if (message.abtest != null && message.hasOwnProperty("abtest")) {
                            if (!Array.isArray(message.abtest))
                                return "abtest: array expected";
                            for (var i = 0; i < message.abtest.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.ABTest.verify(message.abtest[i]);
                                if (error)
                                    return "abtest." + error;
                            }
                        }
                        if (message.careModel != null && message.hasOwnProperty("careModel"))
                            if (typeof message.careModel !== "boolean")
                                return "careModel: boolean expected";
                        return null;
                    };
    
                    /**
                     * Creates a Head message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.Head
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.Head} Head
                     */
                    Head.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.Head)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.Head();
                        if (object.qyySwitch != null)
                            message.qyySwitch = Boolean(object.qyySwitch);
                        if (object.isYouthMode != null)
                            message.isYouthMode = Boolean(object.isYouthMode);
                        if (object.phoneModel != null)
                            message.phoneModel = String(object.phoneModel);
                        if (object.memorySize != null)
                            message.memorySize = object.memorySize | 0;
                        if (object.cpuType != null)
                            message.cpuType = String(object.cpuType);
                        if (object.cpuMaxFreq != null)
                            message.cpuMaxFreq = object.cpuMaxFreq | 0;
                        if (object.cpuCoreNum != null)
                            message.cpuCoreNum = object.cpuCoreNum | 0;
                        if (object.abtest) {
                            if (!Array.isArray(object.abtest))
                                throw TypeError(".trpc.qpay.homepage2.Head.abtest: array expected");
                            message.abtest = [];
                            for (var i = 0; i < object.abtest.length; ++i) {
                                if (typeof object.abtest[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.Head.abtest: object expected");
                                message.abtest[i] = $root.trpc.qpay.homepage2.ABTest.fromObject(object.abtest[i]);
                            }
                        }
                        if (object.careModel != null)
                            message.careModel = Boolean(object.careModel);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a Head message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.Head
                     * @static
                     * @param {trpc.qpay.homepage2.Head} message Head
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Head.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults)
                            object.abtest = [];
                        if (options.defaults) {
                            object.qyySwitch = false;
                            object.isYouthMode = false;
                            object.phoneModel = "";
                            object.memorySize = 0;
                            object.cpuType = "";
                            object.cpuMaxFreq = 0;
                            object.cpuCoreNum = 0;
                            object.careModel = false;
                        }
                        if (message.qyySwitch != null && message.hasOwnProperty("qyySwitch"))
                            object.qyySwitch = message.qyySwitch;
                        if (message.isYouthMode != null && message.hasOwnProperty("isYouthMode"))
                            object.isYouthMode = message.isYouthMode;
                        if (message.phoneModel != null && message.hasOwnProperty("phoneModel"))
                            object.phoneModel = message.phoneModel;
                        if (message.memorySize != null && message.hasOwnProperty("memorySize"))
                            object.memorySize = message.memorySize;
                        if (message.cpuType != null && message.hasOwnProperty("cpuType"))
                            object.cpuType = message.cpuType;
                        if (message.cpuMaxFreq != null && message.hasOwnProperty("cpuMaxFreq"))
                            object.cpuMaxFreq = message.cpuMaxFreq;
                        if (message.cpuCoreNum != null && message.hasOwnProperty("cpuCoreNum"))
                            object.cpuCoreNum = message.cpuCoreNum;
                        if (message.abtest && message.abtest.length) {
                            object.abtest = [];
                            for (var j = 0; j < message.abtest.length; ++j)
                                object.abtest[j] = $root.trpc.qpay.homepage2.ABTest.toObject(message.abtest[j], options);
                        }
                        if (message.careModel != null && message.hasOwnProperty("careModel"))
                            object.careModel = message.careModel;
                        return object;
                    };
    
                    /**
                     * Converts this Head to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.Head
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Head.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for Head
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.Head
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    Head.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.Head";
                    };
    
                    return Head;
                })();
    
                homepage2.AppInfo = (function() {
    
                    /**
                     * Properties of an AppInfo.
                     * @memberof trpc.qpay.homepage2
                     * @interface IAppInfo
                     * @property {number|null} [id] AppInfo id
                     * @property {number|null} [type] AppInfo type
                     * @property {string|null} [name] AppInfo name
                     * @property {string|null} [url] AppInfo url
                     * @property {string|null} [pv] AppInfo pv
                     * @property {string|null} [icon] AppInfo icon
                     * @property {string|null} [smallIcon] AppInfo smallIcon
                     * @property {trpc.qpay.homepage2.IMarket|null} [market] AppInfo market
                     * @property {trpc.qpay.homepage2.IRedPoint|null} [redPoint] AppInfo redPoint
                     * @property {string|null} [companyName] AppInfo companyName
                     * @property {number|Long|null} [bitFlag] AppInfo bitFlag
                     * @property {number|Long|null} [appId] AppInfo appId
                     * @property {boolean|null} [hasStatement] AppInfo hasStatement
                     * @property {string|null} [background] AppInfo background
                     * @property {string|null} [nightBackground] AppInfo nightBackground
                     * @property {string|null} [desc] AppInfo desc
                     */
    
                    /**
                     * Constructs a new AppInfo.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents an AppInfo.
                     * @implements IAppInfo
                     * @constructor
                     * @param {trpc.qpay.homepage2.IAppInfo=} [properties] Properties to set
                     */
                    function AppInfo(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * AppInfo id.
                     * @member {number} id
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.id = 0;
    
                    /**
                     * AppInfo type.
                     * @member {number} type
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.type = 0;
    
                    /**
                     * AppInfo name.
                     * @member {string} name
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.name = "";
    
                    /**
                     * AppInfo url.
                     * @member {string} url
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.url = "";
    
                    /**
                     * AppInfo pv.
                     * @member {string} pv
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.pv = "";
    
                    /**
                     * AppInfo icon.
                     * @member {string} icon
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.icon = "";
    
                    /**
                     * AppInfo smallIcon.
                     * @member {string} smallIcon
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.smallIcon = "";
    
                    /**
                     * AppInfo market.
                     * @member {trpc.qpay.homepage2.IMarket|null|undefined} market
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.market = null;
    
                    /**
                     * AppInfo redPoint.
                     * @member {trpc.qpay.homepage2.IRedPoint|null|undefined} redPoint
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.redPoint = null;
    
                    /**
                     * AppInfo companyName.
                     * @member {string} companyName
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.companyName = "";
    
                    /**
                     * AppInfo bitFlag.
                     * @member {number|Long} bitFlag
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.bitFlag = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * AppInfo appId.
                     * @member {number|Long} appId
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.appId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * AppInfo hasStatement.
                     * @member {boolean} hasStatement
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.hasStatement = false;
    
                    /**
                     * AppInfo background.
                     * @member {string} background
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.background = "";
    
                    /**
                     * AppInfo nightBackground.
                     * @member {string} nightBackground
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.nightBackground = "";
    
                    /**
                     * AppInfo desc.
                     * @member {string} desc
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     */
                    AppInfo.prototype.desc = "";
    
                    /**
                     * Creates a new AppInfo instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @static
                     * @param {trpc.qpay.homepage2.IAppInfo=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.AppInfo} AppInfo instance
                     */
                    AppInfo.create = function create(properties) {
                        return new AppInfo(properties);
                    };
    
                    /**
                     * Encodes the specified AppInfo message. Does not implicitly {@link trpc.qpay.homepage2.AppInfo.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @static
                     * @param {trpc.qpay.homepage2.IAppInfo} message AppInfo message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    AppInfo.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                        if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.type);
                        if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.name);
                        if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                            writer.uint32(/* id 4, wireType 2 =*/34).string(message.url);
                        if (message.pv != null && Object.hasOwnProperty.call(message, "pv"))
                            writer.uint32(/* id 5, wireType 2 =*/42).string(message.pv);
                        if (message.icon != null && Object.hasOwnProperty.call(message, "icon"))
                            writer.uint32(/* id 6, wireType 2 =*/50).string(message.icon);
                        if (message.smallIcon != null && Object.hasOwnProperty.call(message, "smallIcon"))
                            writer.uint32(/* id 7, wireType 2 =*/58).string(message.smallIcon);
                        if (message.market != null && Object.hasOwnProperty.call(message, "market"))
                            $root.trpc.qpay.homepage2.Market.encode(message.market, writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
                        if (message.redPoint != null && Object.hasOwnProperty.call(message, "redPoint"))
                            $root.trpc.qpay.homepage2.RedPoint.encode(message.redPoint, writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
                        if (message.companyName != null && Object.hasOwnProperty.call(message, "companyName"))
                            writer.uint32(/* id 10, wireType 2 =*/82).string(message.companyName);
                        if (message.bitFlag != null && Object.hasOwnProperty.call(message, "bitFlag"))
                            writer.uint32(/* id 11, wireType 0 =*/88).int64(message.bitFlag);
                        if (message.appId != null && Object.hasOwnProperty.call(message, "appId"))
                            writer.uint32(/* id 12, wireType 0 =*/96).int64(message.appId);
                        if (message.hasStatement != null && Object.hasOwnProperty.call(message, "hasStatement"))
                            writer.uint32(/* id 13, wireType 0 =*/104).bool(message.hasStatement);
                        if (message.background != null && Object.hasOwnProperty.call(message, "background"))
                            writer.uint32(/* id 14, wireType 2 =*/114).string(message.background);
                        if (message.nightBackground != null && Object.hasOwnProperty.call(message, "nightBackground"))
                            writer.uint32(/* id 15, wireType 2 =*/122).string(message.nightBackground);
                        if (message.desc != null && Object.hasOwnProperty.call(message, "desc"))
                            writer.uint32(/* id 16, wireType 2 =*/130).string(message.desc);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified AppInfo message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.AppInfo.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @static
                     * @param {trpc.qpay.homepage2.IAppInfo} message AppInfo message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    AppInfo.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes an AppInfo message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.AppInfo} AppInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    AppInfo.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.AppInfo();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.id = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.type = reader.int32();
                                    break;
                                }
                            case 3: {
                                    message.name = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.url = reader.string();
                                    break;
                                }
                            case 5: {
                                    message.pv = reader.string();
                                    break;
                                }
                            case 6: {
                                    message.icon = reader.string();
                                    break;
                                }
                            case 7: {
                                    message.smallIcon = reader.string();
                                    break;
                                }
                            case 8: {
                                    message.market = $root.trpc.qpay.homepage2.Market.decode(reader, reader.uint32());
                                    break;
                                }
                            case 9: {
                                    message.redPoint = $root.trpc.qpay.homepage2.RedPoint.decode(reader, reader.uint32());
                                    break;
                                }
                            case 10: {
                                    message.companyName = reader.string();
                                    break;
                                }
                            case 11: {
                                    message.bitFlag = reader.int64();
                                    break;
                                }
                            case 12: {
                                    message.appId = reader.int64();
                                    break;
                                }
                            case 13: {
                                    message.hasStatement = reader.bool();
                                    break;
                                }
                            case 14: {
                                    message.background = reader.string();
                                    break;
                                }
                            case 15: {
                                    message.nightBackground = reader.string();
                                    break;
                                }
                            case 16: {
                                    message.desc = reader.string();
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
                     * Decodes an AppInfo message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.AppInfo} AppInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    AppInfo.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies an AppInfo message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    AppInfo.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isInteger(message.id))
                                return "id: integer expected";
                        if (message.type != null && message.hasOwnProperty("type"))
                            if (!$util.isInteger(message.type))
                                return "type: integer expected";
                        if (message.name != null && message.hasOwnProperty("name"))
                            if (!$util.isString(message.name))
                                return "name: string expected";
                        if (message.url != null && message.hasOwnProperty("url"))
                            if (!$util.isString(message.url))
                                return "url: string expected";
                        if (message.pv != null && message.hasOwnProperty("pv"))
                            if (!$util.isString(message.pv))
                                return "pv: string expected";
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            if (!$util.isString(message.icon))
                                return "icon: string expected";
                        if (message.smallIcon != null && message.hasOwnProperty("smallIcon"))
                            if (!$util.isString(message.smallIcon))
                                return "smallIcon: string expected";
                        if (message.market != null && message.hasOwnProperty("market")) {
                            var error = $root.trpc.qpay.homepage2.Market.verify(message.market);
                            if (error)
                                return "market." + error;
                        }
                        if (message.redPoint != null && message.hasOwnProperty("redPoint")) {
                            var error = $root.trpc.qpay.homepage2.RedPoint.verify(message.redPoint);
                            if (error)
                                return "redPoint." + error;
                        }
                        if (message.companyName != null && message.hasOwnProperty("companyName"))
                            if (!$util.isString(message.companyName))
                                return "companyName: string expected";
                        if (message.bitFlag != null && message.hasOwnProperty("bitFlag"))
                            if (!$util.isInteger(message.bitFlag) && !(message.bitFlag && $util.isInteger(message.bitFlag.low) && $util.isInteger(message.bitFlag.high)))
                                return "bitFlag: integer|Long expected";
                        if (message.appId != null && message.hasOwnProperty("appId"))
                            if (!$util.isInteger(message.appId) && !(message.appId && $util.isInteger(message.appId.low) && $util.isInteger(message.appId.high)))
                                return "appId: integer|Long expected";
                        if (message.hasStatement != null && message.hasOwnProperty("hasStatement"))
                            if (typeof message.hasStatement !== "boolean")
                                return "hasStatement: boolean expected";
                        if (message.background != null && message.hasOwnProperty("background"))
                            if (!$util.isString(message.background))
                                return "background: string expected";
                        if (message.nightBackground != null && message.hasOwnProperty("nightBackground"))
                            if (!$util.isString(message.nightBackground))
                                return "nightBackground: string expected";
                        if (message.desc != null && message.hasOwnProperty("desc"))
                            if (!$util.isString(message.desc))
                                return "desc: string expected";
                        return null;
                    };
    
                    /**
                     * Creates an AppInfo message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.AppInfo} AppInfo
                     */
                    AppInfo.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.AppInfo)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.AppInfo();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.type != null)
                            message.type = object.type | 0;
                        if (object.name != null)
                            message.name = String(object.name);
                        if (object.url != null)
                            message.url = String(object.url);
                        if (object.pv != null)
                            message.pv = String(object.pv);
                        if (object.icon != null)
                            message.icon = String(object.icon);
                        if (object.smallIcon != null)
                            message.smallIcon = String(object.smallIcon);
                        if (object.market != null) {
                            if (typeof object.market !== "object")
                                throw TypeError(".trpc.qpay.homepage2.AppInfo.market: object expected");
                            message.market = $root.trpc.qpay.homepage2.Market.fromObject(object.market);
                        }
                        if (object.redPoint != null) {
                            if (typeof object.redPoint !== "object")
                                throw TypeError(".trpc.qpay.homepage2.AppInfo.redPoint: object expected");
                            message.redPoint = $root.trpc.qpay.homepage2.RedPoint.fromObject(object.redPoint);
                        }
                        if (object.companyName != null)
                            message.companyName = String(object.companyName);
                        if (object.bitFlag != null)
                            if ($util.Long)
                                (message.bitFlag = $util.Long.fromValue(object.bitFlag)).unsigned = false;
                            else if (typeof object.bitFlag === "string")
                                message.bitFlag = parseInt(object.bitFlag, 10);
                            else if (typeof object.bitFlag === "number")
                                message.bitFlag = object.bitFlag;
                            else if (typeof object.bitFlag === "object")
                                message.bitFlag = new $util.LongBits(object.bitFlag.low >>> 0, object.bitFlag.high >>> 0).toNumber();
                        if (object.appId != null)
                            if ($util.Long)
                                (message.appId = $util.Long.fromValue(object.appId)).unsigned = false;
                            else if (typeof object.appId === "string")
                                message.appId = parseInt(object.appId, 10);
                            else if (typeof object.appId === "number")
                                message.appId = object.appId;
                            else if (typeof object.appId === "object")
                                message.appId = new $util.LongBits(object.appId.low >>> 0, object.appId.high >>> 0).toNumber();
                        if (object.hasStatement != null)
                            message.hasStatement = Boolean(object.hasStatement);
                        if (object.background != null)
                            message.background = String(object.background);
                        if (object.nightBackground != null)
                            message.nightBackground = String(object.nightBackground);
                        if (object.desc != null)
                            message.desc = String(object.desc);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from an AppInfo message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @static
                     * @param {trpc.qpay.homepage2.AppInfo} message AppInfo
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    AppInfo.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.id = 0;
                            object.type = 0;
                            object.name = "";
                            object.url = "";
                            object.pv = "";
                            object.icon = "";
                            object.smallIcon = "";
                            object.market = null;
                            object.redPoint = null;
                            object.companyName = "";
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.bitFlag = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.bitFlag = options.longs === String ? "0" : 0;
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.appId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.appId = options.longs === String ? "0" : 0;
                            object.hasStatement = false;
                            object.background = "";
                            object.nightBackground = "";
                            object.desc = "";
                        }
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.type != null && message.hasOwnProperty("type"))
                            object.type = message.type;
                        if (message.name != null && message.hasOwnProperty("name"))
                            object.name = message.name;
                        if (message.url != null && message.hasOwnProperty("url"))
                            object.url = message.url;
                        if (message.pv != null && message.hasOwnProperty("pv"))
                            object.pv = message.pv;
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            object.icon = message.icon;
                        if (message.smallIcon != null && message.hasOwnProperty("smallIcon"))
                            object.smallIcon = message.smallIcon;
                        if (message.market != null && message.hasOwnProperty("market"))
                            object.market = $root.trpc.qpay.homepage2.Market.toObject(message.market, options);
                        if (message.redPoint != null && message.hasOwnProperty("redPoint"))
                            object.redPoint = $root.trpc.qpay.homepage2.RedPoint.toObject(message.redPoint, options);
                        if (message.companyName != null && message.hasOwnProperty("companyName"))
                            object.companyName = message.companyName;
                        if (message.bitFlag != null && message.hasOwnProperty("bitFlag"))
                            if (typeof message.bitFlag === "number")
                                object.bitFlag = options.longs === String ? String(message.bitFlag) : message.bitFlag;
                            else
                                object.bitFlag = options.longs === String ? $util.Long.prototype.toString.call(message.bitFlag) : options.longs === Number ? new $util.LongBits(message.bitFlag.low >>> 0, message.bitFlag.high >>> 0).toNumber() : message.bitFlag;
                        if (message.appId != null && message.hasOwnProperty("appId"))
                            if (typeof message.appId === "number")
                                object.appId = options.longs === String ? String(message.appId) : message.appId;
                            else
                                object.appId = options.longs === String ? $util.Long.prototype.toString.call(message.appId) : options.longs === Number ? new $util.LongBits(message.appId.low >>> 0, message.appId.high >>> 0).toNumber() : message.appId;
                        if (message.hasStatement != null && message.hasOwnProperty("hasStatement"))
                            object.hasStatement = message.hasStatement;
                        if (message.background != null && message.hasOwnProperty("background"))
                            object.background = message.background;
                        if (message.nightBackground != null && message.hasOwnProperty("nightBackground"))
                            object.nightBackground = message.nightBackground;
                        if (message.desc != null && message.hasOwnProperty("desc"))
                            object.desc = message.desc;
                        return object;
                    };
    
                    /**
                     * Converts this AppInfo to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    AppInfo.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for AppInfo
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.AppInfo
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    AppInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.AppInfo";
                    };
    
                    return AppInfo;
                })();
    
                homepage2.VirtualAsset = (function() {
    
                    /**
                     * Properties of a VirtualAsset.
                     * @memberof trpc.qpay.homepage2
                     * @interface IVirtualAsset
                     * @property {string|null} [title] VirtualAsset title
                     * @property {string|null} [subTitle] VirtualAsset subTitle
                     * @property {string|null} [icon] VirtualAsset icon
                     * @property {string|null} [url] VirtualAsset url
                     * @property {number|null} [type] VirtualAsset type
                     */
    
                    /**
                     * Constructs a new VirtualAsset.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a VirtualAsset.
                     * @implements IVirtualAsset
                     * @constructor
                     * @param {trpc.qpay.homepage2.IVirtualAsset=} [properties] Properties to set
                     */
                    function VirtualAsset(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * VirtualAsset title.
                     * @member {string} title
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @instance
                     */
                    VirtualAsset.prototype.title = "";
    
                    /**
                     * VirtualAsset subTitle.
                     * @member {string} subTitle
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @instance
                     */
                    VirtualAsset.prototype.subTitle = "";
    
                    /**
                     * VirtualAsset icon.
                     * @member {string} icon
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @instance
                     */
                    VirtualAsset.prototype.icon = "";
    
                    /**
                     * VirtualAsset url.
                     * @member {string} url
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @instance
                     */
                    VirtualAsset.prototype.url = "";
    
                    /**
                     * VirtualAsset type.
                     * @member {number} type
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @instance
                     */
                    VirtualAsset.prototype.type = 0;
    
                    /**
                     * Creates a new VirtualAsset instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @static
                     * @param {trpc.qpay.homepage2.IVirtualAsset=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.VirtualAsset} VirtualAsset instance
                     */
                    VirtualAsset.create = function create(properties) {
                        return new VirtualAsset(properties);
                    };
    
                    /**
                     * Encodes the specified VirtualAsset message. Does not implicitly {@link trpc.qpay.homepage2.VirtualAsset.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @static
                     * @param {trpc.qpay.homepage2.IVirtualAsset} message VirtualAsset message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    VirtualAsset.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.title != null && Object.hasOwnProperty.call(message, "title"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.title);
                        if (message.subTitle != null && Object.hasOwnProperty.call(message, "subTitle"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.subTitle);
                        if (message.icon != null && Object.hasOwnProperty.call(message, "icon"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.icon);
                        if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                            writer.uint32(/* id 4, wireType 2 =*/34).string(message.url);
                        if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.type);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified VirtualAsset message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.VirtualAsset.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @static
                     * @param {trpc.qpay.homepage2.IVirtualAsset} message VirtualAsset message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    VirtualAsset.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a VirtualAsset message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.VirtualAsset} VirtualAsset
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    VirtualAsset.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.VirtualAsset();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.title = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.subTitle = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.icon = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.url = reader.string();
                                    break;
                                }
                            case 5: {
                                    message.type = reader.int32();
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
                     * Decodes a VirtualAsset message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.VirtualAsset} VirtualAsset
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    VirtualAsset.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a VirtualAsset message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    VirtualAsset.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.title != null && message.hasOwnProperty("title"))
                            if (!$util.isString(message.title))
                                return "title: string expected";
                        if (message.subTitle != null && message.hasOwnProperty("subTitle"))
                            if (!$util.isString(message.subTitle))
                                return "subTitle: string expected";
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            if (!$util.isString(message.icon))
                                return "icon: string expected";
                        if (message.url != null && message.hasOwnProperty("url"))
                            if (!$util.isString(message.url))
                                return "url: string expected";
                        if (message.type != null && message.hasOwnProperty("type"))
                            if (!$util.isInteger(message.type))
                                return "type: integer expected";
                        return null;
                    };
    
                    /**
                     * Creates a VirtualAsset message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.VirtualAsset} VirtualAsset
                     */
                    VirtualAsset.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.VirtualAsset)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.VirtualAsset();
                        if (object.title != null)
                            message.title = String(object.title);
                        if (object.subTitle != null)
                            message.subTitle = String(object.subTitle);
                        if (object.icon != null)
                            message.icon = String(object.icon);
                        if (object.url != null)
                            message.url = String(object.url);
                        if (object.type != null)
                            message.type = object.type | 0;
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a VirtualAsset message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @static
                     * @param {trpc.qpay.homepage2.VirtualAsset} message VirtualAsset
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    VirtualAsset.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.title = "";
                            object.subTitle = "";
                            object.icon = "";
                            object.url = "";
                            object.type = 0;
                        }
                        if (message.title != null && message.hasOwnProperty("title"))
                            object.title = message.title;
                        if (message.subTitle != null && message.hasOwnProperty("subTitle"))
                            object.subTitle = message.subTitle;
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            object.icon = message.icon;
                        if (message.url != null && message.hasOwnProperty("url"))
                            object.url = message.url;
                        if (message.type != null && message.hasOwnProperty("type"))
                            object.type = message.type;
                        return object;
                    };
    
                    /**
                     * Converts this VirtualAsset to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    VirtualAsset.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for VirtualAsset
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.VirtualAsset
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    VirtualAsset.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.VirtualAsset";
                    };
    
                    return VirtualAsset;
                })();
    
                homepage2.Declaim = (function() {
    
                    /**
                     * Properties of a Declaim.
                     * @memberof trpc.qpay.homepage2
                     * @interface IDeclaim
                     * @property {string|null} [statementTitle] Declaim statementTitle
                     * @property {string|null} [statementContent] Declaim statementContent
                     * @property {string|null} [statementBtnText] Declaim statementBtnText
                     */
    
                    /**
                     * Constructs a new Declaim.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a Declaim.
                     * @implements IDeclaim
                     * @constructor
                     * @param {trpc.qpay.homepage2.IDeclaim=} [properties] Properties to set
                     */
                    function Declaim(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * Declaim statementTitle.
                     * @member {string} statementTitle
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @instance
                     */
                    Declaim.prototype.statementTitle = "";
    
                    /**
                     * Declaim statementContent.
                     * @member {string} statementContent
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @instance
                     */
                    Declaim.prototype.statementContent = "";
    
                    /**
                     * Declaim statementBtnText.
                     * @member {string} statementBtnText
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @instance
                     */
                    Declaim.prototype.statementBtnText = "";
    
                    /**
                     * Creates a new Declaim instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @static
                     * @param {trpc.qpay.homepage2.IDeclaim=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.Declaim} Declaim instance
                     */
                    Declaim.create = function create(properties) {
                        return new Declaim(properties);
                    };
    
                    /**
                     * Encodes the specified Declaim message. Does not implicitly {@link trpc.qpay.homepage2.Declaim.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @static
                     * @param {trpc.qpay.homepage2.IDeclaim} message Declaim message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Declaim.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.statementTitle != null && Object.hasOwnProperty.call(message, "statementTitle"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.statementTitle);
                        if (message.statementContent != null && Object.hasOwnProperty.call(message, "statementContent"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.statementContent);
                        if (message.statementBtnText != null && Object.hasOwnProperty.call(message, "statementBtnText"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.statementBtnText);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified Declaim message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Declaim.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @static
                     * @param {trpc.qpay.homepage2.IDeclaim} message Declaim message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Declaim.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a Declaim message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.Declaim} Declaim
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Declaim.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.Declaim();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.statementTitle = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.statementContent = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.statementBtnText = reader.string();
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
                     * Decodes a Declaim message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.Declaim} Declaim
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Declaim.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a Declaim message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    Declaim.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.statementTitle != null && message.hasOwnProperty("statementTitle"))
                            if (!$util.isString(message.statementTitle))
                                return "statementTitle: string expected";
                        if (message.statementContent != null && message.hasOwnProperty("statementContent"))
                            if (!$util.isString(message.statementContent))
                                return "statementContent: string expected";
                        if (message.statementBtnText != null && message.hasOwnProperty("statementBtnText"))
                            if (!$util.isString(message.statementBtnText))
                                return "statementBtnText: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a Declaim message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.Declaim} Declaim
                     */
                    Declaim.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.Declaim)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.Declaim();
                        if (object.statementTitle != null)
                            message.statementTitle = String(object.statementTitle);
                        if (object.statementContent != null)
                            message.statementContent = String(object.statementContent);
                        if (object.statementBtnText != null)
                            message.statementBtnText = String(object.statementBtnText);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a Declaim message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @static
                     * @param {trpc.qpay.homepage2.Declaim} message Declaim
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Declaim.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.statementTitle = "";
                            object.statementContent = "";
                            object.statementBtnText = "";
                        }
                        if (message.statementTitle != null && message.hasOwnProperty("statementTitle"))
                            object.statementTitle = message.statementTitle;
                        if (message.statementContent != null && message.hasOwnProperty("statementContent"))
                            object.statementContent = message.statementContent;
                        if (message.statementBtnText != null && message.hasOwnProperty("statementBtnText"))
                            object.statementBtnText = message.statementBtnText;
                        return object;
                    };
    
                    /**
                     * Converts this Declaim to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Declaim.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for Declaim
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.Declaim
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    Declaim.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.Declaim";
                    };
    
                    return Declaim;
                })();
    
                homepage2.Belt = (function() {
    
                    /**
                     * Properties of a Belt.
                     * @memberof trpc.qpay.homepage2
                     * @interface IBelt
                     * @property {number|null} [id] Belt id
                     * @property {string|null} [name] Belt name
                     * @property {string|null} [url] Belt url
                     * @property {string|null} [pv] Belt pv
                     * @property {string|null} [icon] Belt icon
                     * @property {number|null} [closeBtnType] Belt closeBtnType
                     * @property {string|null} [closeBtnTitle] Belt closeBtnTitle
                     * @property {number|null} [showCount] Belt showCount
                     * @property {number|null} [type] Belt type
                     * @property {number|null} [iconRedPointType] Belt iconRedPointType
                     * @property {string|null} [iconRedPointUrl] Belt iconRedPointUrl
                     * @property {trpc.qpay.homepage2.IDateRange|null} [range] Belt range
                     * @property {string|null} [text] Belt text
                     */
    
                    /**
                     * Constructs a new Belt.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a Belt.
                     * @implements IBelt
                     * @constructor
                     * @param {trpc.qpay.homepage2.IBelt=} [properties] Properties to set
                     */
                    function Belt(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * Belt id.
                     * @member {number} id
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.id = 0;
    
                    /**
                     * Belt name.
                     * @member {string} name
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.name = "";
    
                    /**
                     * Belt url.
                     * @member {string} url
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.url = "";
    
                    /**
                     * Belt pv.
                     * @member {string} pv
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.pv = "";
    
                    /**
                     * Belt icon.
                     * @member {string} icon
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.icon = "";
    
                    /**
                     * Belt closeBtnType.
                     * @member {number} closeBtnType
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.closeBtnType = 0;
    
                    /**
                     * Belt closeBtnTitle.
                     * @member {string} closeBtnTitle
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.closeBtnTitle = "";
    
                    /**
                     * Belt showCount.
                     * @member {number} showCount
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.showCount = 0;
    
                    /**
                     * Belt type.
                     * @member {number} type
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.type = 0;
    
                    /**
                     * Belt iconRedPointType.
                     * @member {number} iconRedPointType
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.iconRedPointType = 0;
    
                    /**
                     * Belt iconRedPointUrl.
                     * @member {string} iconRedPointUrl
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.iconRedPointUrl = "";
    
                    /**
                     * Belt range.
                     * @member {trpc.qpay.homepage2.IDateRange|null|undefined} range
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.range = null;
    
                    /**
                     * Belt text.
                     * @member {string} text
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     */
                    Belt.prototype.text = "";
    
                    /**
                     * Creates a new Belt instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.Belt
                     * @static
                     * @param {trpc.qpay.homepage2.IBelt=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.Belt} Belt instance
                     */
                    Belt.create = function create(properties) {
                        return new Belt(properties);
                    };
    
                    /**
                     * Encodes the specified Belt message. Does not implicitly {@link trpc.qpay.homepage2.Belt.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.Belt
                     * @static
                     * @param {trpc.qpay.homepage2.IBelt} message Belt message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Belt.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                        if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
                        if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.url);
                        if (message.pv != null && Object.hasOwnProperty.call(message, "pv"))
                            writer.uint32(/* id 4, wireType 2 =*/34).string(message.pv);
                        if (message.icon != null && Object.hasOwnProperty.call(message, "icon"))
                            writer.uint32(/* id 5, wireType 2 =*/42).string(message.icon);
                        if (message.closeBtnType != null && Object.hasOwnProperty.call(message, "closeBtnType"))
                            writer.uint32(/* id 6, wireType 0 =*/48).int32(message.closeBtnType);
                        if (message.closeBtnTitle != null && Object.hasOwnProperty.call(message, "closeBtnTitle"))
                            writer.uint32(/* id 7, wireType 2 =*/58).string(message.closeBtnTitle);
                        if (message.showCount != null && Object.hasOwnProperty.call(message, "showCount"))
                            writer.uint32(/* id 8, wireType 0 =*/64).int32(message.showCount);
                        if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                            writer.uint32(/* id 9, wireType 0 =*/72).int32(message.type);
                        if (message.iconRedPointType != null && Object.hasOwnProperty.call(message, "iconRedPointType"))
                            writer.uint32(/* id 10, wireType 0 =*/80).int32(message.iconRedPointType);
                        if (message.iconRedPointUrl != null && Object.hasOwnProperty.call(message, "iconRedPointUrl"))
                            writer.uint32(/* id 11, wireType 2 =*/90).string(message.iconRedPointUrl);
                        if (message.range != null && Object.hasOwnProperty.call(message, "range"))
                            $root.trpc.qpay.homepage2.DateRange.encode(message.range, writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
                        if (message.text != null && Object.hasOwnProperty.call(message, "text"))
                            writer.uint32(/* id 13, wireType 2 =*/106).string(message.text);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified Belt message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Belt.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.Belt
                     * @static
                     * @param {trpc.qpay.homepage2.IBelt} message Belt message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Belt.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a Belt message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.Belt
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.Belt} Belt
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Belt.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.Belt();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.id = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.name = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.url = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.pv = reader.string();
                                    break;
                                }
                            case 5: {
                                    message.icon = reader.string();
                                    break;
                                }
                            case 6: {
                                    message.closeBtnType = reader.int32();
                                    break;
                                }
                            case 7: {
                                    message.closeBtnTitle = reader.string();
                                    break;
                                }
                            case 8: {
                                    message.showCount = reader.int32();
                                    break;
                                }
                            case 9: {
                                    message.type = reader.int32();
                                    break;
                                }
                            case 10: {
                                    message.iconRedPointType = reader.int32();
                                    break;
                                }
                            case 11: {
                                    message.iconRedPointUrl = reader.string();
                                    break;
                                }
                            case 12: {
                                    message.range = $root.trpc.qpay.homepage2.DateRange.decode(reader, reader.uint32());
                                    break;
                                }
                            case 13: {
                                    message.text = reader.string();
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
                     * Decodes a Belt message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.Belt
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.Belt} Belt
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Belt.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a Belt message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.Belt
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    Belt.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isInteger(message.id))
                                return "id: integer expected";
                        if (message.name != null && message.hasOwnProperty("name"))
                            if (!$util.isString(message.name))
                                return "name: string expected";
                        if (message.url != null && message.hasOwnProperty("url"))
                            if (!$util.isString(message.url))
                                return "url: string expected";
                        if (message.pv != null && message.hasOwnProperty("pv"))
                            if (!$util.isString(message.pv))
                                return "pv: string expected";
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            if (!$util.isString(message.icon))
                                return "icon: string expected";
                        if (message.closeBtnType != null && message.hasOwnProperty("closeBtnType"))
                            if (!$util.isInteger(message.closeBtnType))
                                return "closeBtnType: integer expected";
                        if (message.closeBtnTitle != null && message.hasOwnProperty("closeBtnTitle"))
                            if (!$util.isString(message.closeBtnTitle))
                                return "closeBtnTitle: string expected";
                        if (message.showCount != null && message.hasOwnProperty("showCount"))
                            if (!$util.isInteger(message.showCount))
                                return "showCount: integer expected";
                        if (message.type != null && message.hasOwnProperty("type"))
                            if (!$util.isInteger(message.type))
                                return "type: integer expected";
                        if (message.iconRedPointType != null && message.hasOwnProperty("iconRedPointType"))
                            if (!$util.isInteger(message.iconRedPointType))
                                return "iconRedPointType: integer expected";
                        if (message.iconRedPointUrl != null && message.hasOwnProperty("iconRedPointUrl"))
                            if (!$util.isString(message.iconRedPointUrl))
                                return "iconRedPointUrl: string expected";
                        if (message.range != null && message.hasOwnProperty("range")) {
                            var error = $root.trpc.qpay.homepage2.DateRange.verify(message.range);
                            if (error)
                                return "range." + error;
                        }
                        if (message.text != null && message.hasOwnProperty("text"))
                            if (!$util.isString(message.text))
                                return "text: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a Belt message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.Belt
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.Belt} Belt
                     */
                    Belt.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.Belt)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.Belt();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.name != null)
                            message.name = String(object.name);
                        if (object.url != null)
                            message.url = String(object.url);
                        if (object.pv != null)
                            message.pv = String(object.pv);
                        if (object.icon != null)
                            message.icon = String(object.icon);
                        if (object.closeBtnType != null)
                            message.closeBtnType = object.closeBtnType | 0;
                        if (object.closeBtnTitle != null)
                            message.closeBtnTitle = String(object.closeBtnTitle);
                        if (object.showCount != null)
                            message.showCount = object.showCount | 0;
                        if (object.type != null)
                            message.type = object.type | 0;
                        if (object.iconRedPointType != null)
                            message.iconRedPointType = object.iconRedPointType | 0;
                        if (object.iconRedPointUrl != null)
                            message.iconRedPointUrl = String(object.iconRedPointUrl);
                        if (object.range != null) {
                            if (typeof object.range !== "object")
                                throw TypeError(".trpc.qpay.homepage2.Belt.range: object expected");
                            message.range = $root.trpc.qpay.homepage2.DateRange.fromObject(object.range);
                        }
                        if (object.text != null)
                            message.text = String(object.text);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a Belt message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.Belt
                     * @static
                     * @param {trpc.qpay.homepage2.Belt} message Belt
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Belt.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.id = 0;
                            object.name = "";
                            object.url = "";
                            object.pv = "";
                            object.icon = "";
                            object.closeBtnType = 0;
                            object.closeBtnTitle = "";
                            object.showCount = 0;
                            object.type = 0;
                            object.iconRedPointType = 0;
                            object.iconRedPointUrl = "";
                            object.range = null;
                            object.text = "";
                        }
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.name != null && message.hasOwnProperty("name"))
                            object.name = message.name;
                        if (message.url != null && message.hasOwnProperty("url"))
                            object.url = message.url;
                        if (message.pv != null && message.hasOwnProperty("pv"))
                            object.pv = message.pv;
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            object.icon = message.icon;
                        if (message.closeBtnType != null && message.hasOwnProperty("closeBtnType"))
                            object.closeBtnType = message.closeBtnType;
                        if (message.closeBtnTitle != null && message.hasOwnProperty("closeBtnTitle"))
                            object.closeBtnTitle = message.closeBtnTitle;
                        if (message.showCount != null && message.hasOwnProperty("showCount"))
                            object.showCount = message.showCount;
                        if (message.type != null && message.hasOwnProperty("type"))
                            object.type = message.type;
                        if (message.iconRedPointType != null && message.hasOwnProperty("iconRedPointType"))
                            object.iconRedPointType = message.iconRedPointType;
                        if (message.iconRedPointUrl != null && message.hasOwnProperty("iconRedPointUrl"))
                            object.iconRedPointUrl = message.iconRedPointUrl;
                        if (message.range != null && message.hasOwnProperty("range"))
                            object.range = $root.trpc.qpay.homepage2.DateRange.toObject(message.range, options);
                        if (message.text != null && message.hasOwnProperty("text"))
                            object.text = message.text;
                        return object;
                    };
    
                    /**
                     * Converts this Belt to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.Belt
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Belt.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for Belt
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.Belt
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    Belt.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.Belt";
                    };
    
                    return Belt;
                })();
    
                homepage2.Market = (function() {
    
                    /**
                     * Properties of a Market.
                     * @memberof trpc.qpay.homepage2
                     * @interface IMarket
                     * @property {number|null} [id] Market id
                     * @property {number|null} [type] Market type
                     * @property {string|null} [icon] Market icon
                     * @property {trpc.qpay.homepage2.IDateRange|null} [range] Market range
                     * @property {number|null} [action] Market action
                     * @property {string|null} [name] Market name
                     */
    
                    /**
                     * Constructs a new Market.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a Market.
                     * @implements IMarket
                     * @constructor
                     * @param {trpc.qpay.homepage2.IMarket=} [properties] Properties to set
                     */
                    function Market(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * Market id.
                     * @member {number} id
                     * @memberof trpc.qpay.homepage2.Market
                     * @instance
                     */
                    Market.prototype.id = 0;
    
                    /**
                     * Market type.
                     * @member {number} type
                     * @memberof trpc.qpay.homepage2.Market
                     * @instance
                     */
                    Market.prototype.type = 0;
    
                    /**
                     * Market icon.
                     * @member {string} icon
                     * @memberof trpc.qpay.homepage2.Market
                     * @instance
                     */
                    Market.prototype.icon = "";
    
                    /**
                     * Market range.
                     * @member {trpc.qpay.homepage2.IDateRange|null|undefined} range
                     * @memberof trpc.qpay.homepage2.Market
                     * @instance
                     */
                    Market.prototype.range = null;
    
                    /**
                     * Market action.
                     * @member {number} action
                     * @memberof trpc.qpay.homepage2.Market
                     * @instance
                     */
                    Market.prototype.action = 0;
    
                    /**
                     * Market name.
                     * @member {string} name
                     * @memberof trpc.qpay.homepage2.Market
                     * @instance
                     */
                    Market.prototype.name = "";
    
                    /**
                     * Creates a new Market instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.Market
                     * @static
                     * @param {trpc.qpay.homepage2.IMarket=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.Market} Market instance
                     */
                    Market.create = function create(properties) {
                        return new Market(properties);
                    };
    
                    /**
                     * Encodes the specified Market message. Does not implicitly {@link trpc.qpay.homepage2.Market.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.Market
                     * @static
                     * @param {trpc.qpay.homepage2.IMarket} message Market message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Market.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                        if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.type);
                        if (message.icon != null && Object.hasOwnProperty.call(message, "icon"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.icon);
                        if (message.range != null && Object.hasOwnProperty.call(message, "range"))
                            $root.trpc.qpay.homepage2.DateRange.encode(message.range, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
                        if (message.action != null && Object.hasOwnProperty.call(message, "action"))
                            writer.uint32(/* id 5, wireType 0 =*/40).int32(message.action);
                        if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                            writer.uint32(/* id 6, wireType 2 =*/50).string(message.name);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified Market message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Market.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.Market
                     * @static
                     * @param {trpc.qpay.homepage2.IMarket} message Market message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Market.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a Market message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.Market
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.Market} Market
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Market.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.Market();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.id = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.type = reader.int32();
                                    break;
                                }
                            case 3: {
                                    message.icon = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.range = $root.trpc.qpay.homepage2.DateRange.decode(reader, reader.uint32());
                                    break;
                                }
                            case 5: {
                                    message.action = reader.int32();
                                    break;
                                }
                            case 6: {
                                    message.name = reader.string();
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
                     * Decodes a Market message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.Market
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.Market} Market
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Market.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a Market message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.Market
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    Market.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isInteger(message.id))
                                return "id: integer expected";
                        if (message.type != null && message.hasOwnProperty("type"))
                            if (!$util.isInteger(message.type))
                                return "type: integer expected";
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            if (!$util.isString(message.icon))
                                return "icon: string expected";
                        if (message.range != null && message.hasOwnProperty("range")) {
                            var error = $root.trpc.qpay.homepage2.DateRange.verify(message.range);
                            if (error)
                                return "range." + error;
                        }
                        if (message.action != null && message.hasOwnProperty("action"))
                            if (!$util.isInteger(message.action))
                                return "action: integer expected";
                        if (message.name != null && message.hasOwnProperty("name"))
                            if (!$util.isString(message.name))
                                return "name: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a Market message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.Market
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.Market} Market
                     */
                    Market.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.Market)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.Market();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.type != null)
                            message.type = object.type | 0;
                        if (object.icon != null)
                            message.icon = String(object.icon);
                        if (object.range != null) {
                            if (typeof object.range !== "object")
                                throw TypeError(".trpc.qpay.homepage2.Market.range: object expected");
                            message.range = $root.trpc.qpay.homepage2.DateRange.fromObject(object.range);
                        }
                        if (object.action != null)
                            message.action = object.action | 0;
                        if (object.name != null)
                            message.name = String(object.name);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a Market message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.Market
                     * @static
                     * @param {trpc.qpay.homepage2.Market} message Market
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Market.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.id = 0;
                            object.type = 0;
                            object.icon = "";
                            object.range = null;
                            object.action = 0;
                            object.name = "";
                        }
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.type != null && message.hasOwnProperty("type"))
                            object.type = message.type;
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            object.icon = message.icon;
                        if (message.range != null && message.hasOwnProperty("range"))
                            object.range = $root.trpc.qpay.homepage2.DateRange.toObject(message.range, options);
                        if (message.action != null && message.hasOwnProperty("action"))
                            object.action = message.action;
                        if (message.name != null && message.hasOwnProperty("name"))
                            object.name = message.name;
                        return object;
                    };
    
                    /**
                     * Converts this Market to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.Market
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Market.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for Market
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.Market
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    Market.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.Market";
                    };
    
                    return Market;
                })();
    
                homepage2.RedPoint = (function() {
    
                    /**
                     * Properties of a RedPoint.
                     * @memberof trpc.qpay.homepage2
                     * @interface IRedPoint
                     * @property {number|null} [id] RedPoint id
                     * @property {trpc.qpay.homepage2.IDateRange|null} [range] RedPoint range
                     * @property {number|null} [type] RedPoint type
                     */
    
                    /**
                     * Constructs a new RedPoint.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a RedPoint.
                     * @implements IRedPoint
                     * @constructor
                     * @param {trpc.qpay.homepage2.IRedPoint=} [properties] Properties to set
                     */
                    function RedPoint(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * RedPoint id.
                     * @member {number} id
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @instance
                     */
                    RedPoint.prototype.id = 0;
    
                    /**
                     * RedPoint range.
                     * @member {trpc.qpay.homepage2.IDateRange|null|undefined} range
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @instance
                     */
                    RedPoint.prototype.range = null;
    
                    /**
                     * RedPoint type.
                     * @member {number} type
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @instance
                     */
                    RedPoint.prototype.type = 0;
    
                    /**
                     * Creates a new RedPoint instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @static
                     * @param {trpc.qpay.homepage2.IRedPoint=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.RedPoint} RedPoint instance
                     */
                    RedPoint.create = function create(properties) {
                        return new RedPoint(properties);
                    };
    
                    /**
                     * Encodes the specified RedPoint message. Does not implicitly {@link trpc.qpay.homepage2.RedPoint.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @static
                     * @param {trpc.qpay.homepage2.IRedPoint} message RedPoint message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    RedPoint.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                        if (message.range != null && Object.hasOwnProperty.call(message, "range"))
                            $root.trpc.qpay.homepage2.DateRange.encode(message.range, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
                        if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.type);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified RedPoint message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.RedPoint.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @static
                     * @param {trpc.qpay.homepage2.IRedPoint} message RedPoint message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    RedPoint.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a RedPoint message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.RedPoint} RedPoint
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    RedPoint.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.RedPoint();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.id = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.range = $root.trpc.qpay.homepage2.DateRange.decode(reader, reader.uint32());
                                    break;
                                }
                            case 3: {
                                    message.type = reader.int32();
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
                     * Decodes a RedPoint message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.RedPoint} RedPoint
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    RedPoint.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a RedPoint message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    RedPoint.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isInteger(message.id))
                                return "id: integer expected";
                        if (message.range != null && message.hasOwnProperty("range")) {
                            var error = $root.trpc.qpay.homepage2.DateRange.verify(message.range);
                            if (error)
                                return "range." + error;
                        }
                        if (message.type != null && message.hasOwnProperty("type"))
                            if (!$util.isInteger(message.type))
                                return "type: integer expected";
                        return null;
                    };
    
                    /**
                     * Creates a RedPoint message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.RedPoint} RedPoint
                     */
                    RedPoint.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.RedPoint)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.RedPoint();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.range != null) {
                            if (typeof object.range !== "object")
                                throw TypeError(".trpc.qpay.homepage2.RedPoint.range: object expected");
                            message.range = $root.trpc.qpay.homepage2.DateRange.fromObject(object.range);
                        }
                        if (object.type != null)
                            message.type = object.type | 0;
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a RedPoint message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @static
                     * @param {trpc.qpay.homepage2.RedPoint} message RedPoint
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    RedPoint.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.id = 0;
                            object.range = null;
                            object.type = 0;
                        }
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.range != null && message.hasOwnProperty("range"))
                            object.range = $root.trpc.qpay.homepage2.DateRange.toObject(message.range, options);
                        if (message.type != null && message.hasOwnProperty("type"))
                            object.type = message.type;
                        return object;
                    };
    
                    /**
                     * Converts this RedPoint to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    RedPoint.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for RedPoint
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.RedPoint
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    RedPoint.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.RedPoint";
                    };
    
                    return RedPoint;
                })();
    
                homepage2.DateRange = (function() {
    
                    /**
                     * Properties of a DateRange.
                     * @memberof trpc.qpay.homepage2
                     * @interface IDateRange
                     * @property {number|Long|null} [begin] DateRange begin
                     * @property {number|Long|null} [end] DateRange end
                     */
    
                    /**
                     * Constructs a new DateRange.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a DateRange.
                     * @implements IDateRange
                     * @constructor
                     * @param {trpc.qpay.homepage2.IDateRange=} [properties] Properties to set
                     */
                    function DateRange(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * DateRange begin.
                     * @member {number|Long} begin
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @instance
                     */
                    DateRange.prototype.begin = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * DateRange end.
                     * @member {number|Long} end
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @instance
                     */
                    DateRange.prototype.end = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * Creates a new DateRange instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @static
                     * @param {trpc.qpay.homepage2.IDateRange=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.DateRange} DateRange instance
                     */
                    DateRange.create = function create(properties) {
                        return new DateRange(properties);
                    };
    
                    /**
                     * Encodes the specified DateRange message. Does not implicitly {@link trpc.qpay.homepage2.DateRange.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @static
                     * @param {trpc.qpay.homepage2.IDateRange} message DateRange message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    DateRange.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.begin != null && Object.hasOwnProperty.call(message, "begin"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int64(message.begin);
                        if (message.end != null && Object.hasOwnProperty.call(message, "end"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int64(message.end);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified DateRange message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.DateRange.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @static
                     * @param {trpc.qpay.homepage2.IDateRange} message DateRange message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    DateRange.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a DateRange message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.DateRange} DateRange
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    DateRange.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.DateRange();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.begin = reader.int64();
                                    break;
                                }
                            case 2: {
                                    message.end = reader.int64();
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
                     * Decodes a DateRange message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.DateRange} DateRange
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    DateRange.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a DateRange message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    DateRange.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.begin != null && message.hasOwnProperty("begin"))
                            if (!$util.isInteger(message.begin) && !(message.begin && $util.isInteger(message.begin.low) && $util.isInteger(message.begin.high)))
                                return "begin: integer|Long expected";
                        if (message.end != null && message.hasOwnProperty("end"))
                            if (!$util.isInteger(message.end) && !(message.end && $util.isInteger(message.end.low) && $util.isInteger(message.end.high)))
                                return "end: integer|Long expected";
                        return null;
                    };
    
                    /**
                     * Creates a DateRange message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.DateRange} DateRange
                     */
                    DateRange.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.DateRange)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.DateRange();
                        if (object.begin != null)
                            if ($util.Long)
                                (message.begin = $util.Long.fromValue(object.begin)).unsigned = false;
                            else if (typeof object.begin === "string")
                                message.begin = parseInt(object.begin, 10);
                            else if (typeof object.begin === "number")
                                message.begin = object.begin;
                            else if (typeof object.begin === "object")
                                message.begin = new $util.LongBits(object.begin.low >>> 0, object.begin.high >>> 0).toNumber();
                        if (object.end != null)
                            if ($util.Long)
                                (message.end = $util.Long.fromValue(object.end)).unsigned = false;
                            else if (typeof object.end === "string")
                                message.end = parseInt(object.end, 10);
                            else if (typeof object.end === "number")
                                message.end = object.end;
                            else if (typeof object.end === "object")
                                message.end = new $util.LongBits(object.end.low >>> 0, object.end.high >>> 0).toNumber();
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a DateRange message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @static
                     * @param {trpc.qpay.homepage2.DateRange} message DateRange
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    DateRange.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.begin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.begin = options.longs === String ? "0" : 0;
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.end = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.end = options.longs === String ? "0" : 0;
                        }
                        if (message.begin != null && message.hasOwnProperty("begin"))
                            if (typeof message.begin === "number")
                                object.begin = options.longs === String ? String(message.begin) : message.begin;
                            else
                                object.begin = options.longs === String ? $util.Long.prototype.toString.call(message.begin) : options.longs === Number ? new $util.LongBits(message.begin.low >>> 0, message.begin.high >>> 0).toNumber() : message.begin;
                        if (message.end != null && message.hasOwnProperty("end"))
                            if (typeof message.end === "number")
                                object.end = options.longs === String ? String(message.end) : message.end;
                            else
                                object.end = options.longs === String ? $util.Long.prototype.toString.call(message.end) : options.longs === Number ? new $util.LongBits(message.end.low >>> 0, message.end.high >>> 0).toNumber() : message.end;
                        return object;
                    };
    
                    /**
                     * Converts this DateRange to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    DateRange.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for DateRange
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.DateRange
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    DateRange.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.DateRange";
                    };
    
                    return DateRange;
                })();
    
                homepage2.H5 = (function() {
    
                    /**
                     * Properties of a H5.
                     * @memberof trpc.qpay.homepage2
                     * @interface IH5
                     * @property {boolean|null} [isOpen] H5 isOpen
                     * @property {string|null} [url] H5 url
                     * @property {string|null} [skeleton] H5 skeleton
                     */
    
                    /**
                     * Constructs a new H5.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a H5.
                     * @implements IH5
                     * @constructor
                     * @param {trpc.qpay.homepage2.IH5=} [properties] Properties to set
                     */
                    function H5(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * H5 isOpen.
                     * @member {boolean} isOpen
                     * @memberof trpc.qpay.homepage2.H5
                     * @instance
                     */
                    H5.prototype.isOpen = false;
    
                    /**
                     * H5 url.
                     * @member {string} url
                     * @memberof trpc.qpay.homepage2.H5
                     * @instance
                     */
                    H5.prototype.url = "";
    
                    /**
                     * H5 skeleton.
                     * @member {string} skeleton
                     * @memberof trpc.qpay.homepage2.H5
                     * @instance
                     */
                    H5.prototype.skeleton = "";
    
                    /**
                     * Creates a new H5 instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.H5
                     * @static
                     * @param {trpc.qpay.homepage2.IH5=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.H5} H5 instance
                     */
                    H5.create = function create(properties) {
                        return new H5(properties);
                    };
    
                    /**
                     * Encodes the specified H5 message. Does not implicitly {@link trpc.qpay.homepage2.H5.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.H5
                     * @static
                     * @param {trpc.qpay.homepage2.IH5} message H5 message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    H5.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.isOpen != null && Object.hasOwnProperty.call(message, "isOpen"))
                            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.isOpen);
                        if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.url);
                        if (message.skeleton != null && Object.hasOwnProperty.call(message, "skeleton"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.skeleton);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified H5 message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.H5.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.H5
                     * @static
                     * @param {trpc.qpay.homepage2.IH5} message H5 message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    H5.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a H5 message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.H5
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.H5} H5
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    H5.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.H5();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.isOpen = reader.bool();
                                    break;
                                }
                            case 2: {
                                    message.url = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.skeleton = reader.string();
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
                     * Decodes a H5 message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.H5
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.H5} H5
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    H5.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a H5 message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.H5
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    H5.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.isOpen != null && message.hasOwnProperty("isOpen"))
                            if (typeof message.isOpen !== "boolean")
                                return "isOpen: boolean expected";
                        if (message.url != null && message.hasOwnProperty("url"))
                            if (!$util.isString(message.url))
                                return "url: string expected";
                        if (message.skeleton != null && message.hasOwnProperty("skeleton"))
                            if (!$util.isString(message.skeleton))
                                return "skeleton: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a H5 message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.H5
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.H5} H5
                     */
                    H5.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.H5)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.H5();
                        if (object.isOpen != null)
                            message.isOpen = Boolean(object.isOpen);
                        if (object.url != null)
                            message.url = String(object.url);
                        if (object.skeleton != null)
                            message.skeleton = String(object.skeleton);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a H5 message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.H5
                     * @static
                     * @param {trpc.qpay.homepage2.H5} message H5
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    H5.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.isOpen = false;
                            object.url = "";
                            object.skeleton = "";
                        }
                        if (message.isOpen != null && message.hasOwnProperty("isOpen"))
                            object.isOpen = message.isOpen;
                        if (message.url != null && message.hasOwnProperty("url"))
                            object.url = message.url;
                        if (message.skeleton != null && message.hasOwnProperty("skeleton"))
                            object.skeleton = message.skeleton;
                        return object;
                    };
    
                    /**
                     * Converts this H5 to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.H5
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    H5.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for H5
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.H5
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    H5.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.H5";
                    };
    
                    return H5;
                })();
    
                homepage2.VirtualEntity = (function() {
    
                    /**
                     * Properties of a VirtualEntity.
                     * @memberof trpc.qpay.homepage2
                     * @interface IVirtualEntity
                     * @property {number|null} [id] VirtualEntity id
                     * @property {number|null} [type] VirtualEntity type
                     * @property {trpc.qpay.homepage2.IMarket|null} [market] VirtualEntity market
                     * @property {trpc.qpay.homepage2.IRedPoint|null} [redPoint] VirtualEntity redPoint
                     */
    
                    /**
                     * Constructs a new VirtualEntity.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a VirtualEntity.
                     * @implements IVirtualEntity
                     * @constructor
                     * @param {trpc.qpay.homepage2.IVirtualEntity=} [properties] Properties to set
                     */
                    function VirtualEntity(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * VirtualEntity id.
                     * @member {number} id
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @instance
                     */
                    VirtualEntity.prototype.id = 0;
    
                    /**
                     * VirtualEntity type.
                     * @member {number} type
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @instance
                     */
                    VirtualEntity.prototype.type = 0;
    
                    /**
                     * VirtualEntity market.
                     * @member {trpc.qpay.homepage2.IMarket|null|undefined} market
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @instance
                     */
                    VirtualEntity.prototype.market = null;
    
                    /**
                     * VirtualEntity redPoint.
                     * @member {trpc.qpay.homepage2.IRedPoint|null|undefined} redPoint
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @instance
                     */
                    VirtualEntity.prototype.redPoint = null;
    
                    /**
                     * Creates a new VirtualEntity instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @static
                     * @param {trpc.qpay.homepage2.IVirtualEntity=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.VirtualEntity} VirtualEntity instance
                     */
                    VirtualEntity.create = function create(properties) {
                        return new VirtualEntity(properties);
                    };
    
                    /**
                     * Encodes the specified VirtualEntity message. Does not implicitly {@link trpc.qpay.homepage2.VirtualEntity.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @static
                     * @param {trpc.qpay.homepage2.IVirtualEntity} message VirtualEntity message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    VirtualEntity.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                        if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.type);
                        if (message.market != null && Object.hasOwnProperty.call(message, "market"))
                            $root.trpc.qpay.homepage2.Market.encode(message.market, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
                        if (message.redPoint != null && Object.hasOwnProperty.call(message, "redPoint"))
                            $root.trpc.qpay.homepage2.RedPoint.encode(message.redPoint, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified VirtualEntity message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.VirtualEntity.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @static
                     * @param {trpc.qpay.homepage2.IVirtualEntity} message VirtualEntity message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    VirtualEntity.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a VirtualEntity message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.VirtualEntity} VirtualEntity
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    VirtualEntity.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.VirtualEntity();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.id = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.type = reader.int32();
                                    break;
                                }
                            case 3: {
                                    message.market = $root.trpc.qpay.homepage2.Market.decode(reader, reader.uint32());
                                    break;
                                }
                            case 4: {
                                    message.redPoint = $root.trpc.qpay.homepage2.RedPoint.decode(reader, reader.uint32());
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
                     * Decodes a VirtualEntity message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.VirtualEntity} VirtualEntity
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    VirtualEntity.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a VirtualEntity message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    VirtualEntity.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isInteger(message.id))
                                return "id: integer expected";
                        if (message.type != null && message.hasOwnProperty("type"))
                            if (!$util.isInteger(message.type))
                                return "type: integer expected";
                        if (message.market != null && message.hasOwnProperty("market")) {
                            var error = $root.trpc.qpay.homepage2.Market.verify(message.market);
                            if (error)
                                return "market." + error;
                        }
                        if (message.redPoint != null && message.hasOwnProperty("redPoint")) {
                            var error = $root.trpc.qpay.homepage2.RedPoint.verify(message.redPoint);
                            if (error)
                                return "redPoint." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a VirtualEntity message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.VirtualEntity} VirtualEntity
                     */
                    VirtualEntity.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.VirtualEntity)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.VirtualEntity();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.type != null)
                            message.type = object.type | 0;
                        if (object.market != null) {
                            if (typeof object.market !== "object")
                                throw TypeError(".trpc.qpay.homepage2.VirtualEntity.market: object expected");
                            message.market = $root.trpc.qpay.homepage2.Market.fromObject(object.market);
                        }
                        if (object.redPoint != null) {
                            if (typeof object.redPoint !== "object")
                                throw TypeError(".trpc.qpay.homepage2.VirtualEntity.redPoint: object expected");
                            message.redPoint = $root.trpc.qpay.homepage2.RedPoint.fromObject(object.redPoint);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a VirtualEntity message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @static
                     * @param {trpc.qpay.homepage2.VirtualEntity} message VirtualEntity
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    VirtualEntity.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.id = 0;
                            object.type = 0;
                            object.market = null;
                            object.redPoint = null;
                        }
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.type != null && message.hasOwnProperty("type"))
                            object.type = message.type;
                        if (message.market != null && message.hasOwnProperty("market"))
                            object.market = $root.trpc.qpay.homepage2.Market.toObject(message.market, options);
                        if (message.redPoint != null && message.hasOwnProperty("redPoint"))
                            object.redPoint = $root.trpc.qpay.homepage2.RedPoint.toObject(message.redPoint, options);
                        return object;
                    };
    
                    /**
                     * Converts this VirtualEntity to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    VirtualEntity.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for VirtualEntity
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.VirtualEntity
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    VirtualEntity.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.VirtualEntity";
                    };
    
                    return VirtualEntity;
                })();
    
                homepage2.Control = (function() {
    
                    /**
                     * Properties of a Control.
                     * @memberof trpc.qpay.homepage2
                     * @interface IControl
                     * @property {boolean|null} [hasTopAppSep] Control hasTopAppSep
                     */
    
                    /**
                     * Constructs a new Control.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a Control.
                     * @implements IControl
                     * @constructor
                     * @param {trpc.qpay.homepage2.IControl=} [properties] Properties to set
                     */
                    function Control(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * Control hasTopAppSep.
                     * @member {boolean} hasTopAppSep
                     * @memberof trpc.qpay.homepage2.Control
                     * @instance
                     */
                    Control.prototype.hasTopAppSep = false;
    
                    /**
                     * Creates a new Control instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.Control
                     * @static
                     * @param {trpc.qpay.homepage2.IControl=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.Control} Control instance
                     */
                    Control.create = function create(properties) {
                        return new Control(properties);
                    };
    
                    /**
                     * Encodes the specified Control message. Does not implicitly {@link trpc.qpay.homepage2.Control.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.Control
                     * @static
                     * @param {trpc.qpay.homepage2.IControl} message Control message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Control.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.hasTopAppSep != null && Object.hasOwnProperty.call(message, "hasTopAppSep"))
                            writer.uint32(/* id 1, wireType 0 =*/8).bool(message.hasTopAppSep);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified Control message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Control.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.Control
                     * @static
                     * @param {trpc.qpay.homepage2.IControl} message Control message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Control.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a Control message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.Control
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.Control} Control
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Control.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.Control();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.hasTopAppSep = reader.bool();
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
                     * Decodes a Control message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.Control
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.Control} Control
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Control.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a Control message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.Control
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    Control.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.hasTopAppSep != null && message.hasOwnProperty("hasTopAppSep"))
                            if (typeof message.hasTopAppSep !== "boolean")
                                return "hasTopAppSep: boolean expected";
                        return null;
                    };
    
                    /**
                     * Creates a Control message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.Control
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.Control} Control
                     */
                    Control.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.Control)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.Control();
                        if (object.hasTopAppSep != null)
                            message.hasTopAppSep = Boolean(object.hasTopAppSep);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a Control message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.Control
                     * @static
                     * @param {trpc.qpay.homepage2.Control} message Control
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Control.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            object.hasTopAppSep = false;
                        if (message.hasTopAppSep != null && message.hasOwnProperty("hasTopAppSep"))
                            object.hasTopAppSep = message.hasTopAppSep;
                        return object;
                    };
    
                    /**
                     * Converts this Control to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.Control
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Control.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for Control
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.Control
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    Control.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.Control";
                    };
    
                    return Control;
                })();
    
                homepage2.GetWalletSettingReq = (function() {
    
                    /**
                     * Properties of a GetWalletSettingReq.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetWalletSettingReq
                     * @property {trpc.qpay.homepage2.IHead|null} [head] GetWalletSettingReq head
                     */
    
                    /**
                     * Constructs a new GetWalletSettingReq.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetWalletSettingReq.
                     * @implements IGetWalletSettingReq
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetWalletSettingReq=} [properties] Properties to set
                     */
                    function GetWalletSettingReq(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetWalletSettingReq head.
                     * @member {trpc.qpay.homepage2.IHead|null|undefined} head
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @instance
                     */
                    GetWalletSettingReq.prototype.head = null;
    
                    /**
                     * Creates a new GetWalletSettingReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetWalletSettingReq=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetWalletSettingReq} GetWalletSettingReq instance
                     */
                    GetWalletSettingReq.create = function create(properties) {
                        return new GetWalletSettingReq(properties);
                    };
    
                    /**
                     * Encodes the specified GetWalletSettingReq message. Does not implicitly {@link trpc.qpay.homepage2.GetWalletSettingReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetWalletSettingReq} message GetWalletSettingReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetWalletSettingReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                            $root.trpc.qpay.homepage2.Head.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetWalletSettingReq message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetWalletSettingReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetWalletSettingReq} message GetWalletSettingReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetWalletSettingReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetWalletSettingReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetWalletSettingReq} GetWalletSettingReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetWalletSettingReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetWalletSettingReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.head = $root.trpc.qpay.homepage2.Head.decode(reader, reader.uint32());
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
                     * Decodes a GetWalletSettingReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetWalletSettingReq} GetWalletSettingReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetWalletSettingReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetWalletSettingReq message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetWalletSettingReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.head != null && message.hasOwnProperty("head")) {
                            var error = $root.trpc.qpay.homepage2.Head.verify(message.head);
                            if (error)
                                return "head." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetWalletSettingReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetWalletSettingReq} GetWalletSettingReq
                     */
                    GetWalletSettingReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetWalletSettingReq)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetWalletSettingReq();
                        if (object.head != null) {
                            if (typeof object.head !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetWalletSettingReq.head: object expected");
                            message.head = $root.trpc.qpay.homepage2.Head.fromObject(object.head);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetWalletSettingReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @static
                     * @param {trpc.qpay.homepage2.GetWalletSettingReq} message GetWalletSettingReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetWalletSettingReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            object.head = null;
                        if (message.head != null && message.hasOwnProperty("head"))
                            object.head = $root.trpc.qpay.homepage2.Head.toObject(message.head, options);
                        return object;
                    };
    
                    /**
                     * Converts this GetWalletSettingReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetWalletSettingReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetWalletSettingReq
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetWalletSettingReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetWalletSettingReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetWalletSettingReq";
                    };
    
                    return GetWalletSettingReq;
                })();
    
                homepage2.GetWalletSettingRsp = (function() {
    
                    /**
                     * Properties of a GetWalletSettingRsp.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetWalletSettingRsp
                     * @property {Array.<trpc.qpay.homepage2.ISettingGroup>|null} [groups] GetWalletSettingRsp groups
                     */
    
                    /**
                     * Constructs a new GetWalletSettingRsp.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetWalletSettingRsp.
                     * @implements IGetWalletSettingRsp
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetWalletSettingRsp=} [properties] Properties to set
                     */
                    function GetWalletSettingRsp(properties) {
                        this.groups = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetWalletSettingRsp groups.
                     * @member {Array.<trpc.qpay.homepage2.ISettingGroup>} groups
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @instance
                     */
                    GetWalletSettingRsp.prototype.groups = $util.emptyArray;
    
                    /**
                     * Creates a new GetWalletSettingRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetWalletSettingRsp=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetWalletSettingRsp} GetWalletSettingRsp instance
                     */
                    GetWalletSettingRsp.create = function create(properties) {
                        return new GetWalletSettingRsp(properties);
                    };
    
                    /**
                     * Encodes the specified GetWalletSettingRsp message. Does not implicitly {@link trpc.qpay.homepage2.GetWalletSettingRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetWalletSettingRsp} message GetWalletSettingRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetWalletSettingRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.groups != null && message.groups.length)
                            for (var i = 0; i < message.groups.length; ++i)
                                $root.trpc.qpay.homepage2.SettingGroup.encode(message.groups[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetWalletSettingRsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetWalletSettingRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetWalletSettingRsp} message GetWalletSettingRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetWalletSettingRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetWalletSettingRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetWalletSettingRsp} GetWalletSettingRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetWalletSettingRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetWalletSettingRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    if (!(message.groups && message.groups.length))
                                        message.groups = [];
                                    message.groups.push($root.trpc.qpay.homepage2.SettingGroup.decode(reader, reader.uint32()));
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
                     * Decodes a GetWalletSettingRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetWalletSettingRsp} GetWalletSettingRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetWalletSettingRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetWalletSettingRsp message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetWalletSettingRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.groups != null && message.hasOwnProperty("groups")) {
                            if (!Array.isArray(message.groups))
                                return "groups: array expected";
                            for (var i = 0; i < message.groups.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.SettingGroup.verify(message.groups[i]);
                                if (error)
                                    return "groups." + error;
                            }
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetWalletSettingRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetWalletSettingRsp} GetWalletSettingRsp
                     */
                    GetWalletSettingRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetWalletSettingRsp)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetWalletSettingRsp();
                        if (object.groups) {
                            if (!Array.isArray(object.groups))
                                throw TypeError(".trpc.qpay.homepage2.GetWalletSettingRsp.groups: array expected");
                            message.groups = [];
                            for (var i = 0; i < object.groups.length; ++i) {
                                if (typeof object.groups[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetWalletSettingRsp.groups: object expected");
                                message.groups[i] = $root.trpc.qpay.homepage2.SettingGroup.fromObject(object.groups[i]);
                            }
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetWalletSettingRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @static
                     * @param {trpc.qpay.homepage2.GetWalletSettingRsp} message GetWalletSettingRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetWalletSettingRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults)
                            object.groups = [];
                        if (message.groups && message.groups.length) {
                            object.groups = [];
                            for (var j = 0; j < message.groups.length; ++j)
                                object.groups[j] = $root.trpc.qpay.homepage2.SettingGroup.toObject(message.groups[j], options);
                        }
                        return object;
                    };
    
                    /**
                     * Converts this GetWalletSettingRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetWalletSettingRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetWalletSettingRsp
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetWalletSettingRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetWalletSettingRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetWalletSettingRsp";
                    };
    
                    return GetWalletSettingRsp;
                })();
    
                homepage2.GetPaySettingReq = (function() {
    
                    /**
                     * Properties of a GetPaySettingReq.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetPaySettingReq
                     * @property {trpc.qpay.homepage2.IHead|null} [head] GetPaySettingReq head
                     */
    
                    /**
                     * Constructs a new GetPaySettingReq.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetPaySettingReq.
                     * @implements IGetPaySettingReq
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetPaySettingReq=} [properties] Properties to set
                     */
                    function GetPaySettingReq(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetPaySettingReq head.
                     * @member {trpc.qpay.homepage2.IHead|null|undefined} head
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @instance
                     */
                    GetPaySettingReq.prototype.head = null;
    
                    /**
                     * Creates a new GetPaySettingReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetPaySettingReq=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetPaySettingReq} GetPaySettingReq instance
                     */
                    GetPaySettingReq.create = function create(properties) {
                        return new GetPaySettingReq(properties);
                    };
    
                    /**
                     * Encodes the specified GetPaySettingReq message. Does not implicitly {@link trpc.qpay.homepage2.GetPaySettingReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetPaySettingReq} message GetPaySettingReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetPaySettingReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                            $root.trpc.qpay.homepage2.Head.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetPaySettingReq message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetPaySettingReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetPaySettingReq} message GetPaySettingReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetPaySettingReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetPaySettingReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetPaySettingReq} GetPaySettingReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetPaySettingReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetPaySettingReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.head = $root.trpc.qpay.homepage2.Head.decode(reader, reader.uint32());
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
                     * Decodes a GetPaySettingReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetPaySettingReq} GetPaySettingReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetPaySettingReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetPaySettingReq message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetPaySettingReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.head != null && message.hasOwnProperty("head")) {
                            var error = $root.trpc.qpay.homepage2.Head.verify(message.head);
                            if (error)
                                return "head." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetPaySettingReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetPaySettingReq} GetPaySettingReq
                     */
                    GetPaySettingReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetPaySettingReq)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetPaySettingReq();
                        if (object.head != null) {
                            if (typeof object.head !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetPaySettingReq.head: object expected");
                            message.head = $root.trpc.qpay.homepage2.Head.fromObject(object.head);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetPaySettingReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @static
                     * @param {trpc.qpay.homepage2.GetPaySettingReq} message GetPaySettingReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetPaySettingReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            object.head = null;
                        if (message.head != null && message.hasOwnProperty("head"))
                            object.head = $root.trpc.qpay.homepage2.Head.toObject(message.head, options);
                        return object;
                    };
    
                    /**
                     * Converts this GetPaySettingReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetPaySettingReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetPaySettingReq
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetPaySettingReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetPaySettingReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetPaySettingReq";
                    };
    
                    return GetPaySettingReq;
                })();
    
                homepage2.GetPaySettingRsp = (function() {
    
                    /**
                     * Properties of a GetPaySettingRsp.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetPaySettingRsp
                     * @property {Array.<trpc.qpay.homepage2.ISettingGroup>|null} [groups] GetPaySettingRsp groups
                     */
    
                    /**
                     * Constructs a new GetPaySettingRsp.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetPaySettingRsp.
                     * @implements IGetPaySettingRsp
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetPaySettingRsp=} [properties] Properties to set
                     */
                    function GetPaySettingRsp(properties) {
                        this.groups = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetPaySettingRsp groups.
                     * @member {Array.<trpc.qpay.homepage2.ISettingGroup>} groups
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @instance
                     */
                    GetPaySettingRsp.prototype.groups = $util.emptyArray;
    
                    /**
                     * Creates a new GetPaySettingRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetPaySettingRsp=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetPaySettingRsp} GetPaySettingRsp instance
                     */
                    GetPaySettingRsp.create = function create(properties) {
                        return new GetPaySettingRsp(properties);
                    };
    
                    /**
                     * Encodes the specified GetPaySettingRsp message. Does not implicitly {@link trpc.qpay.homepage2.GetPaySettingRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetPaySettingRsp} message GetPaySettingRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetPaySettingRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.groups != null && message.groups.length)
                            for (var i = 0; i < message.groups.length; ++i)
                                $root.trpc.qpay.homepage2.SettingGroup.encode(message.groups[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetPaySettingRsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetPaySettingRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetPaySettingRsp} message GetPaySettingRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetPaySettingRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetPaySettingRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetPaySettingRsp} GetPaySettingRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetPaySettingRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetPaySettingRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    if (!(message.groups && message.groups.length))
                                        message.groups = [];
                                    message.groups.push($root.trpc.qpay.homepage2.SettingGroup.decode(reader, reader.uint32()));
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
                     * Decodes a GetPaySettingRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetPaySettingRsp} GetPaySettingRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetPaySettingRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetPaySettingRsp message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetPaySettingRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.groups != null && message.hasOwnProperty("groups")) {
                            if (!Array.isArray(message.groups))
                                return "groups: array expected";
                            for (var i = 0; i < message.groups.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.SettingGroup.verify(message.groups[i]);
                                if (error)
                                    return "groups." + error;
                            }
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetPaySettingRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetPaySettingRsp} GetPaySettingRsp
                     */
                    GetPaySettingRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetPaySettingRsp)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetPaySettingRsp();
                        if (object.groups) {
                            if (!Array.isArray(object.groups))
                                throw TypeError(".trpc.qpay.homepage2.GetPaySettingRsp.groups: array expected");
                            message.groups = [];
                            for (var i = 0; i < object.groups.length; ++i) {
                                if (typeof object.groups[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetPaySettingRsp.groups: object expected");
                                message.groups[i] = $root.trpc.qpay.homepage2.SettingGroup.fromObject(object.groups[i]);
                            }
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetPaySettingRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @static
                     * @param {trpc.qpay.homepage2.GetPaySettingRsp} message GetPaySettingRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetPaySettingRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults)
                            object.groups = [];
                        if (message.groups && message.groups.length) {
                            object.groups = [];
                            for (var j = 0; j < message.groups.length; ++j)
                                object.groups[j] = $root.trpc.qpay.homepage2.SettingGroup.toObject(message.groups[j], options);
                        }
                        return object;
                    };
    
                    /**
                     * Converts this GetPaySettingRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetPaySettingRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetPaySettingRsp
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetPaySettingRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetPaySettingRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetPaySettingRsp";
                    };
    
                    return GetPaySettingRsp;
                })();
    
                homepage2.GetAccountReq = (function() {
    
                    /**
                     * Properties of a GetAccountReq.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetAccountReq
                     * @property {trpc.qpay.homepage2.IHead|null} [head] GetAccountReq head
                     */
    
                    /**
                     * Constructs a new GetAccountReq.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetAccountReq.
                     * @implements IGetAccountReq
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetAccountReq=} [properties] Properties to set
                     */
                    function GetAccountReq(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetAccountReq head.
                     * @member {trpc.qpay.homepage2.IHead|null|undefined} head
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @instance
                     */
                    GetAccountReq.prototype.head = null;
    
                    /**
                     * Creates a new GetAccountReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetAccountReq=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetAccountReq} GetAccountReq instance
                     */
                    GetAccountReq.create = function create(properties) {
                        return new GetAccountReq(properties);
                    };
    
                    /**
                     * Encodes the specified GetAccountReq message. Does not implicitly {@link trpc.qpay.homepage2.GetAccountReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetAccountReq} message GetAccountReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetAccountReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                            $root.trpc.qpay.homepage2.Head.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetAccountReq message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetAccountReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @static
                     * @param {trpc.qpay.homepage2.IGetAccountReq} message GetAccountReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetAccountReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetAccountReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetAccountReq} GetAccountReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetAccountReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetAccountReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.head = $root.trpc.qpay.homepage2.Head.decode(reader, reader.uint32());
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
                     * Decodes a GetAccountReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetAccountReq} GetAccountReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetAccountReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetAccountReq message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetAccountReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.head != null && message.hasOwnProperty("head")) {
                            var error = $root.trpc.qpay.homepage2.Head.verify(message.head);
                            if (error)
                                return "head." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetAccountReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetAccountReq} GetAccountReq
                     */
                    GetAccountReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetAccountReq)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetAccountReq();
                        if (object.head != null) {
                            if (typeof object.head !== "object")
                                throw TypeError(".trpc.qpay.homepage2.GetAccountReq.head: object expected");
                            message.head = $root.trpc.qpay.homepage2.Head.fromObject(object.head);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetAccountReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @static
                     * @param {trpc.qpay.homepage2.GetAccountReq} message GetAccountReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetAccountReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            object.head = null;
                        if (message.head != null && message.hasOwnProperty("head"))
                            object.head = $root.trpc.qpay.homepage2.Head.toObject(message.head, options);
                        return object;
                    };
    
                    /**
                     * Converts this GetAccountReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetAccountReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetAccountReq
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetAccountReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetAccountReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetAccountReq";
                    };
    
                    return GetAccountReq;
                })();
    
                homepage2.GetAccountRsp = (function() {
    
                    /**
                     * Properties of a GetAccountRsp.
                     * @memberof trpc.qpay.homepage2
                     * @interface IGetAccountRsp
                     * @property {Array.<trpc.qpay.homepage2.IEntry>|null} [topEntry] GetAccountRsp topEntry
                     */
    
                    /**
                     * Constructs a new GetAccountRsp.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a GetAccountRsp.
                     * @implements IGetAccountRsp
                     * @constructor
                     * @param {trpc.qpay.homepage2.IGetAccountRsp=} [properties] Properties to set
                     */
                    function GetAccountRsp(properties) {
                        this.topEntry = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * GetAccountRsp topEntry.
                     * @member {Array.<trpc.qpay.homepage2.IEntry>} topEntry
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @instance
                     */
                    GetAccountRsp.prototype.topEntry = $util.emptyArray;
    
                    /**
                     * Creates a new GetAccountRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetAccountRsp=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.GetAccountRsp} GetAccountRsp instance
                     */
                    GetAccountRsp.create = function create(properties) {
                        return new GetAccountRsp(properties);
                    };
    
                    /**
                     * Encodes the specified GetAccountRsp message. Does not implicitly {@link trpc.qpay.homepage2.GetAccountRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetAccountRsp} message GetAccountRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetAccountRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.topEntry != null && message.topEntry.length)
                            for (var i = 0; i < message.topEntry.length; ++i)
                                $root.trpc.qpay.homepage2.Entry.encode(message.topEntry[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified GetAccountRsp message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.GetAccountRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @static
                     * @param {trpc.qpay.homepage2.IGetAccountRsp} message GetAccountRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    GetAccountRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a GetAccountRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.GetAccountRsp} GetAccountRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetAccountRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.GetAccountRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    if (!(message.topEntry && message.topEntry.length))
                                        message.topEntry = [];
                                    message.topEntry.push($root.trpc.qpay.homepage2.Entry.decode(reader, reader.uint32()));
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
                     * Decodes a GetAccountRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.GetAccountRsp} GetAccountRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    GetAccountRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a GetAccountRsp message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    GetAccountRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.topEntry != null && message.hasOwnProperty("topEntry")) {
                            if (!Array.isArray(message.topEntry))
                                return "topEntry: array expected";
                            for (var i = 0; i < message.topEntry.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.Entry.verify(message.topEntry[i]);
                                if (error)
                                    return "topEntry." + error;
                            }
                        }
                        return null;
                    };
    
                    /**
                     * Creates a GetAccountRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.GetAccountRsp} GetAccountRsp
                     */
                    GetAccountRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.GetAccountRsp)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.GetAccountRsp();
                        if (object.topEntry) {
                            if (!Array.isArray(object.topEntry))
                                throw TypeError(".trpc.qpay.homepage2.GetAccountRsp.topEntry: array expected");
                            message.topEntry = [];
                            for (var i = 0; i < object.topEntry.length; ++i) {
                                if (typeof object.topEntry[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.GetAccountRsp.topEntry: object expected");
                                message.topEntry[i] = $root.trpc.qpay.homepage2.Entry.fromObject(object.topEntry[i]);
                            }
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a GetAccountRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @static
                     * @param {trpc.qpay.homepage2.GetAccountRsp} message GetAccountRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    GetAccountRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults)
                            object.topEntry = [];
                        if (message.topEntry && message.topEntry.length) {
                            object.topEntry = [];
                            for (var j = 0; j < message.topEntry.length; ++j)
                                object.topEntry[j] = $root.trpc.qpay.homepage2.Entry.toObject(message.topEntry[j], options);
                        }
                        return object;
                    };
    
                    /**
                     * Converts this GetAccountRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    GetAccountRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for GetAccountRsp
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.GetAccountRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    GetAccountRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.GetAccountRsp";
                    };
    
                    return GetAccountRsp;
                })();
    
                homepage2.SettingGroup = (function() {
    
                    /**
                     * Properties of a SettingGroup.
                     * @memberof trpc.qpay.homepage2
                     * @interface ISettingGroup
                     * @property {number|null} [id] SettingGroup id
                     * @property {string|null} [name] SettingGroup name
                     * @property {Array.<trpc.qpay.homepage2.ISettingItem>|null} [items] SettingGroup items
                     */
    
                    /**
                     * Constructs a new SettingGroup.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a SettingGroup.
                     * @implements ISettingGroup
                     * @constructor
                     * @param {trpc.qpay.homepage2.ISettingGroup=} [properties] Properties to set
                     */
                    function SettingGroup(properties) {
                        this.items = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * SettingGroup id.
                     * @member {number} id
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @instance
                     */
                    SettingGroup.prototype.id = 0;
    
                    /**
                     * SettingGroup name.
                     * @member {string} name
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @instance
                     */
                    SettingGroup.prototype.name = "";
    
                    /**
                     * SettingGroup items.
                     * @member {Array.<trpc.qpay.homepage2.ISettingItem>} items
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @instance
                     */
                    SettingGroup.prototype.items = $util.emptyArray;
    
                    /**
                     * Creates a new SettingGroup instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @static
                     * @param {trpc.qpay.homepage2.ISettingGroup=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.SettingGroup} SettingGroup instance
                     */
                    SettingGroup.create = function create(properties) {
                        return new SettingGroup(properties);
                    };
    
                    /**
                     * Encodes the specified SettingGroup message. Does not implicitly {@link trpc.qpay.homepage2.SettingGroup.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @static
                     * @param {trpc.qpay.homepage2.ISettingGroup} message SettingGroup message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    SettingGroup.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                        if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
                        if (message.items != null && message.items.length)
                            for (var i = 0; i < message.items.length; ++i)
                                $root.trpc.qpay.homepage2.SettingItem.encode(message.items[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified SettingGroup message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.SettingGroup.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @static
                     * @param {trpc.qpay.homepage2.ISettingGroup} message SettingGroup message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    SettingGroup.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a SettingGroup message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.SettingGroup} SettingGroup
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    SettingGroup.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.SettingGroup();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.id = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.name = reader.string();
                                    break;
                                }
                            case 3: {
                                    if (!(message.items && message.items.length))
                                        message.items = [];
                                    message.items.push($root.trpc.qpay.homepage2.SettingItem.decode(reader, reader.uint32()));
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
                     * Decodes a SettingGroup message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.SettingGroup} SettingGroup
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    SettingGroup.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a SettingGroup message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    SettingGroup.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isInteger(message.id))
                                return "id: integer expected";
                        if (message.name != null && message.hasOwnProperty("name"))
                            if (!$util.isString(message.name))
                                return "name: string expected";
                        if (message.items != null && message.hasOwnProperty("items")) {
                            if (!Array.isArray(message.items))
                                return "items: array expected";
                            for (var i = 0; i < message.items.length; ++i) {
                                var error = $root.trpc.qpay.homepage2.SettingItem.verify(message.items[i]);
                                if (error)
                                    return "items." + error;
                            }
                        }
                        return null;
                    };
    
                    /**
                     * Creates a SettingGroup message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.SettingGroup} SettingGroup
                     */
                    SettingGroup.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.SettingGroup)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.SettingGroup();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.name != null)
                            message.name = String(object.name);
                        if (object.items) {
                            if (!Array.isArray(object.items))
                                throw TypeError(".trpc.qpay.homepage2.SettingGroup.items: array expected");
                            message.items = [];
                            for (var i = 0; i < object.items.length; ++i) {
                                if (typeof object.items[i] !== "object")
                                    throw TypeError(".trpc.qpay.homepage2.SettingGroup.items: object expected");
                                message.items[i] = $root.trpc.qpay.homepage2.SettingItem.fromObject(object.items[i]);
                            }
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a SettingGroup message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @static
                     * @param {trpc.qpay.homepage2.SettingGroup} message SettingGroup
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    SettingGroup.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults)
                            object.items = [];
                        if (options.defaults) {
                            object.id = 0;
                            object.name = "";
                        }
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.name != null && message.hasOwnProperty("name"))
                            object.name = message.name;
                        if (message.items && message.items.length) {
                            object.items = [];
                            for (var j = 0; j < message.items.length; ++j)
                                object.items[j] = $root.trpc.qpay.homepage2.SettingItem.toObject(message.items[j], options);
                        }
                        return object;
                    };
    
                    /**
                     * Converts this SettingGroup to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    SettingGroup.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for SettingGroup
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.SettingGroup
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    SettingGroup.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.SettingGroup";
                    };
    
                    return SettingGroup;
                })();
    
                homepage2.SettingItem = (function() {
    
                    /**
                     * Properties of a SettingItem.
                     * @memberof trpc.qpay.homepage2
                     * @interface ISettingItem
                     * @property {number|null} [id] SettingItem id
                     * @property {string|null} [name] SettingItem name
                     * @property {string|null} [subName] SettingItem subName
                     * @property {string|null} [icon] SettingItem icon
                     * @property {string|null} [pv] SettingItem pv
                     * @property {string|null} [url] SettingItem url
                     * @property {trpc.qpay.homepage2.SettingType|null} [settingType] SettingItem settingType
                     * @property {trpc.qpay.homepage2.IRedPoint|null} [redPoint] SettingItem redPoint
                     */
    
                    /**
                     * Constructs a new SettingItem.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a SettingItem.
                     * @implements ISettingItem
                     * @constructor
                     * @param {trpc.qpay.homepage2.ISettingItem=} [properties] Properties to set
                     */
                    function SettingItem(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * SettingItem id.
                     * @member {number} id
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @instance
                     */
                    SettingItem.prototype.id = 0;
    
                    /**
                     * SettingItem name.
                     * @member {string} name
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @instance
                     */
                    SettingItem.prototype.name = "";
    
                    /**
                     * SettingItem subName.
                     * @member {string} subName
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @instance
                     */
                    SettingItem.prototype.subName = "";
    
                    /**
                     * SettingItem icon.
                     * @member {string} icon
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @instance
                     */
                    SettingItem.prototype.icon = "";
    
                    /**
                     * SettingItem pv.
                     * @member {string} pv
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @instance
                     */
                    SettingItem.prototype.pv = "";
    
                    /**
                     * SettingItem url.
                     * @member {string} url
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @instance
                     */
                    SettingItem.prototype.url = "";
    
                    /**
                     * SettingItem settingType.
                     * @member {trpc.qpay.homepage2.SettingType} settingType
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @instance
                     */
                    SettingItem.prototype.settingType = 0;
    
                    /**
                     * SettingItem redPoint.
                     * @member {trpc.qpay.homepage2.IRedPoint|null|undefined} redPoint
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @instance
                     */
                    SettingItem.prototype.redPoint = null;
    
                    /**
                     * Creates a new SettingItem instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @static
                     * @param {trpc.qpay.homepage2.ISettingItem=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.SettingItem} SettingItem instance
                     */
                    SettingItem.create = function create(properties) {
                        return new SettingItem(properties);
                    };
    
                    /**
                     * Encodes the specified SettingItem message. Does not implicitly {@link trpc.qpay.homepage2.SettingItem.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @static
                     * @param {trpc.qpay.homepage2.ISettingItem} message SettingItem message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    SettingItem.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                        if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
                        if (message.subName != null && Object.hasOwnProperty.call(message, "subName"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.subName);
                        if (message.icon != null && Object.hasOwnProperty.call(message, "icon"))
                            writer.uint32(/* id 4, wireType 2 =*/34).string(message.icon);
                        if (message.pv != null && Object.hasOwnProperty.call(message, "pv"))
                            writer.uint32(/* id 5, wireType 2 =*/42).string(message.pv);
                        if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                            writer.uint32(/* id 6, wireType 2 =*/50).string(message.url);
                        if (message.settingType != null && Object.hasOwnProperty.call(message, "settingType"))
                            writer.uint32(/* id 7, wireType 0 =*/56).int32(message.settingType);
                        if (message.redPoint != null && Object.hasOwnProperty.call(message, "redPoint"))
                            $root.trpc.qpay.homepage2.RedPoint.encode(message.redPoint, writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified SettingItem message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.SettingItem.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @static
                     * @param {trpc.qpay.homepage2.ISettingItem} message SettingItem message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    SettingItem.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a SettingItem message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.SettingItem} SettingItem
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    SettingItem.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.SettingItem();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.id = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.name = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.subName = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.icon = reader.string();
                                    break;
                                }
                            case 5: {
                                    message.pv = reader.string();
                                    break;
                                }
                            case 6: {
                                    message.url = reader.string();
                                    break;
                                }
                            case 7: {
                                    message.settingType = reader.int32();
                                    break;
                                }
                            case 8: {
                                    message.redPoint = $root.trpc.qpay.homepage2.RedPoint.decode(reader, reader.uint32());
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
                     * Decodes a SettingItem message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.SettingItem} SettingItem
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    SettingItem.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a SettingItem message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    SettingItem.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isInteger(message.id))
                                return "id: integer expected";
                        if (message.name != null && message.hasOwnProperty("name"))
                            if (!$util.isString(message.name))
                                return "name: string expected";
                        if (message.subName != null && message.hasOwnProperty("subName"))
                            if (!$util.isString(message.subName))
                                return "subName: string expected";
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            if (!$util.isString(message.icon))
                                return "icon: string expected";
                        if (message.pv != null && message.hasOwnProperty("pv"))
                            if (!$util.isString(message.pv))
                                return "pv: string expected";
                        if (message.url != null && message.hasOwnProperty("url"))
                            if (!$util.isString(message.url))
                                return "url: string expected";
                        if (message.settingType != null && message.hasOwnProperty("settingType"))
                            switch (message.settingType) {
                            default:
                                return "settingType: enum value expected";
                            case 0:
                            case 1:
                            case 2:
                            case 3:
                            case 4:
                            case 5:
                            case 6:
                            case 7:
                            case 8:
                            case 9:
                            case 10:
                            case 11:
                            case 12:
                            case 13:
                            case 14:
                            case 15:
                                break;
                            }
                        if (message.redPoint != null && message.hasOwnProperty("redPoint")) {
                            var error = $root.trpc.qpay.homepage2.RedPoint.verify(message.redPoint);
                            if (error)
                                return "redPoint." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a SettingItem message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.SettingItem} SettingItem
                     */
                    SettingItem.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.SettingItem)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.SettingItem();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.name != null)
                            message.name = String(object.name);
                        if (object.subName != null)
                            message.subName = String(object.subName);
                        if (object.icon != null)
                            message.icon = String(object.icon);
                        if (object.pv != null)
                            message.pv = String(object.pv);
                        if (object.url != null)
                            message.url = String(object.url);
                        switch (object.settingType) {
                        default:
                            if (typeof object.settingType === "number") {
                                message.settingType = object.settingType;
                                break;
                            }
                            break;
                        case "NORMAL":
                        case 0:
                            message.settingType = 0;
                            break;
                        case "POINTS":
                        case 1:
                            message.settingType = 1;
                            break;
                        case "FINGERPRINTER":
                        case 2:
                            message.settingType = 2;
                            break;
                        case "COUPON":
                        case 3:
                            message.settingType = 3;
                            break;
                        case "SMART_WATCH":
                        case 4:
                            message.settingType = 4;
                            break;
                        case "GESTURE_PASSWORD":
                        case 5:
                            message.settingType = 5;
                            break;
                        case "SUBSCRIPTION_CENTER":
                        case 6:
                            message.settingType = 6;
                            break;
                        case "TRANSACTION":
                        case 7:
                            message.settingType = 7;
                            break;
                        case "CHANGE_PASSWORD":
                        case 8:
                            message.settingType = 8;
                            break;
                        case "RETRIEVE_PASSWORD":
                        case 9:
                            message.settingType = 9;
                            break;
                        case "PAYMENT_SECURITY":
                        case 10:
                            message.settingType = 10;
                            break;
                        case "FAQ":
                        case 11:
                            message.settingType = 11;
                            break;
                        case "PERSONALIZED_H5":
                        case 12:
                            message.settingType = 12;
                            break;
                        case "PERSONALIZED_SWITCH":
                        case 13:
                            message.settingType = 13;
                            break;
                        case "FACE_PAYMENT":
                        case 14:
                            message.settingType = 14;
                            break;
                        case "APP_MANAGE":
                        case 15:
                            message.settingType = 15;
                            break;
                        }
                        if (object.redPoint != null) {
                            if (typeof object.redPoint !== "object")
                                throw TypeError(".trpc.qpay.homepage2.SettingItem.redPoint: object expected");
                            message.redPoint = $root.trpc.qpay.homepage2.RedPoint.fromObject(object.redPoint);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a SettingItem message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @static
                     * @param {trpc.qpay.homepage2.SettingItem} message SettingItem
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    SettingItem.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.id = 0;
                            object.name = "";
                            object.subName = "";
                            object.icon = "";
                            object.pv = "";
                            object.url = "";
                            object.settingType = options.enums === String ? "NORMAL" : 0;
                            object.redPoint = null;
                        }
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.name != null && message.hasOwnProperty("name"))
                            object.name = message.name;
                        if (message.subName != null && message.hasOwnProperty("subName"))
                            object.subName = message.subName;
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            object.icon = message.icon;
                        if (message.pv != null && message.hasOwnProperty("pv"))
                            object.pv = message.pv;
                        if (message.url != null && message.hasOwnProperty("url"))
                            object.url = message.url;
                        if (message.settingType != null && message.hasOwnProperty("settingType"))
                            object.settingType = options.enums === String ? $root.trpc.qpay.homepage2.SettingType[message.settingType] === undefined ? message.settingType : $root.trpc.qpay.homepage2.SettingType[message.settingType] : message.settingType;
                        if (message.redPoint != null && message.hasOwnProperty("redPoint"))
                            object.redPoint = $root.trpc.qpay.homepage2.RedPoint.toObject(message.redPoint, options);
                        return object;
                    };
    
                    /**
                     * Converts this SettingItem to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    SettingItem.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for SettingItem
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.SettingItem
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    SettingItem.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.SettingItem";
                    };
    
                    return SettingItem;
                })();
    
                homepage2.Entry = (function() {
    
                    /**
                     * Properties of an Entry.
                     * @memberof trpc.qpay.homepage2
                     * @interface IEntry
                     * @property {number|null} [id] Entry id
                     * @property {string|null} [name] Entry name
                     * @property {string|null} [subName] Entry subName
                     * @property {string|null} [icon] Entry icon
                     * @property {string|null} [pv] Entry pv
                     * @property {string|null} [url] Entry url
                     * @property {trpc.qpay.homepage2.IRedPoint|null} [redPoint] Entry redPoint
                     */
    
                    /**
                     * Constructs a new Entry.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents an Entry.
                     * @implements IEntry
                     * @constructor
                     * @param {trpc.qpay.homepage2.IEntry=} [properties] Properties to set
                     */
                    function Entry(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * Entry id.
                     * @member {number} id
                     * @memberof trpc.qpay.homepage2.Entry
                     * @instance
                     */
                    Entry.prototype.id = 0;
    
                    /**
                     * Entry name.
                     * @member {string} name
                     * @memberof trpc.qpay.homepage2.Entry
                     * @instance
                     */
                    Entry.prototype.name = "";
    
                    /**
                     * Entry subName.
                     * @member {string} subName
                     * @memberof trpc.qpay.homepage2.Entry
                     * @instance
                     */
                    Entry.prototype.subName = "";
    
                    /**
                     * Entry icon.
                     * @member {string} icon
                     * @memberof trpc.qpay.homepage2.Entry
                     * @instance
                     */
                    Entry.prototype.icon = "";
    
                    /**
                     * Entry pv.
                     * @member {string} pv
                     * @memberof trpc.qpay.homepage2.Entry
                     * @instance
                     */
                    Entry.prototype.pv = "";
    
                    /**
                     * Entry url.
                     * @member {string} url
                     * @memberof trpc.qpay.homepage2.Entry
                     * @instance
                     */
                    Entry.prototype.url = "";
    
                    /**
                     * Entry redPoint.
                     * @member {trpc.qpay.homepage2.IRedPoint|null|undefined} redPoint
                     * @memberof trpc.qpay.homepage2.Entry
                     * @instance
                     */
                    Entry.prototype.redPoint = null;
    
                    /**
                     * Creates a new Entry instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.Entry
                     * @static
                     * @param {trpc.qpay.homepage2.IEntry=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.Entry} Entry instance
                     */
                    Entry.create = function create(properties) {
                        return new Entry(properties);
                    };
    
                    /**
                     * Encodes the specified Entry message. Does not implicitly {@link trpc.qpay.homepage2.Entry.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.Entry
                     * @static
                     * @param {trpc.qpay.homepage2.IEntry} message Entry message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Entry.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                        if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
                        if (message.subName != null && Object.hasOwnProperty.call(message, "subName"))
                            writer.uint32(/* id 3, wireType 2 =*/26).string(message.subName);
                        if (message.icon != null && Object.hasOwnProperty.call(message, "icon"))
                            writer.uint32(/* id 4, wireType 2 =*/34).string(message.icon);
                        if (message.pv != null && Object.hasOwnProperty.call(message, "pv"))
                            writer.uint32(/* id 5, wireType 2 =*/42).string(message.pv);
                        if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                            writer.uint32(/* id 6, wireType 2 =*/50).string(message.url);
                        if (message.redPoint != null && Object.hasOwnProperty.call(message, "redPoint"))
                            $root.trpc.qpay.homepage2.RedPoint.encode(message.redPoint, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified Entry message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.Entry.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.Entry
                     * @static
                     * @param {trpc.qpay.homepage2.IEntry} message Entry message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    Entry.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes an Entry message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.Entry
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.Entry} Entry
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Entry.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.Entry();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.id = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.name = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.subName = reader.string();
                                    break;
                                }
                            case 4: {
                                    message.icon = reader.string();
                                    break;
                                }
                            case 5: {
                                    message.pv = reader.string();
                                    break;
                                }
                            case 6: {
                                    message.url = reader.string();
                                    break;
                                }
                            case 7: {
                                    message.redPoint = $root.trpc.qpay.homepage2.RedPoint.decode(reader, reader.uint32());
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
                     * Decodes an Entry message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.Entry
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.Entry} Entry
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    Entry.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies an Entry message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.Entry
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    Entry.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isInteger(message.id))
                                return "id: integer expected";
                        if (message.name != null && message.hasOwnProperty("name"))
                            if (!$util.isString(message.name))
                                return "name: string expected";
                        if (message.subName != null && message.hasOwnProperty("subName"))
                            if (!$util.isString(message.subName))
                                return "subName: string expected";
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            if (!$util.isString(message.icon))
                                return "icon: string expected";
                        if (message.pv != null && message.hasOwnProperty("pv"))
                            if (!$util.isString(message.pv))
                                return "pv: string expected";
                        if (message.url != null && message.hasOwnProperty("url"))
                            if (!$util.isString(message.url))
                                return "url: string expected";
                        if (message.redPoint != null && message.hasOwnProperty("redPoint")) {
                            var error = $root.trpc.qpay.homepage2.RedPoint.verify(message.redPoint);
                            if (error)
                                return "redPoint." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates an Entry message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.Entry
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.Entry} Entry
                     */
                    Entry.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.Entry)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.Entry();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.name != null)
                            message.name = String(object.name);
                        if (object.subName != null)
                            message.subName = String(object.subName);
                        if (object.icon != null)
                            message.icon = String(object.icon);
                        if (object.pv != null)
                            message.pv = String(object.pv);
                        if (object.url != null)
                            message.url = String(object.url);
                        if (object.redPoint != null) {
                            if (typeof object.redPoint !== "object")
                                throw TypeError(".trpc.qpay.homepage2.Entry.redPoint: object expected");
                            message.redPoint = $root.trpc.qpay.homepage2.RedPoint.fromObject(object.redPoint);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from an Entry message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.Entry
                     * @static
                     * @param {trpc.qpay.homepage2.Entry} message Entry
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    Entry.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.id = 0;
                            object.name = "";
                            object.subName = "";
                            object.icon = "";
                            object.pv = "";
                            object.url = "";
                            object.redPoint = null;
                        }
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.name != null && message.hasOwnProperty("name"))
                            object.name = message.name;
                        if (message.subName != null && message.hasOwnProperty("subName"))
                            object.subName = message.subName;
                        if (message.icon != null && message.hasOwnProperty("icon"))
                            object.icon = message.icon;
                        if (message.pv != null && message.hasOwnProperty("pv"))
                            object.pv = message.pv;
                        if (message.url != null && message.hasOwnProperty("url"))
                            object.url = message.url;
                        if (message.redPoint != null && message.hasOwnProperty("redPoint"))
                            object.redPoint = $root.trpc.qpay.homepage2.RedPoint.toObject(message.redPoint, options);
                        return object;
                    };
    
                    /**
                     * Converts this Entry to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.Entry
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    Entry.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for Entry
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.Entry
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    Entry.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.Entry";
                    };
    
                    return Entry;
                })();
    
                /**
                 * SettingType enum.
                 * @name trpc.qpay.homepage2.SettingType
                 * @enum {number}
                 * @property {number} NORMAL=0 NORMAL value
                 * @property {number} POINTS=1 POINTS value
                 * @property {number} FINGERPRINTER=2 FINGERPRINTER value
                 * @property {number} COUPON=3 COUPON value
                 * @property {number} SMART_WATCH=4 SMART_WATCH value
                 * @property {number} GESTURE_PASSWORD=5 GESTURE_PASSWORD value
                 * @property {number} SUBSCRIPTION_CENTER=6 SUBSCRIPTION_CENTER value
                 * @property {number} TRANSACTION=7 TRANSACTION value
                 * @property {number} CHANGE_PASSWORD=8 CHANGE_PASSWORD value
                 * @property {number} RETRIEVE_PASSWORD=9 RETRIEVE_PASSWORD value
                 * @property {number} PAYMENT_SECURITY=10 PAYMENT_SECURITY value
                 * @property {number} FAQ=11 FAQ value
                 * @property {number} PERSONALIZED_H5=12 PERSONALIZED_H5 value
                 * @property {number} PERSONALIZED_SWITCH=13 PERSONALIZED_SWITCH value
                 * @property {number} FACE_PAYMENT=14 FACE_PAYMENT value
                 * @property {number} APP_MANAGE=15 APP_MANAGE value
                 */
                homepage2.SettingType = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "NORMAL"] = 0;
                    values[valuesById[1] = "POINTS"] = 1;
                    values[valuesById[2] = "FINGERPRINTER"] = 2;
                    values[valuesById[3] = "COUPON"] = 3;
                    values[valuesById[4] = "SMART_WATCH"] = 4;
                    values[valuesById[5] = "GESTURE_PASSWORD"] = 5;
                    values[valuesById[6] = "SUBSCRIPTION_CENTER"] = 6;
                    values[valuesById[7] = "TRANSACTION"] = 7;
                    values[valuesById[8] = "CHANGE_PASSWORD"] = 8;
                    values[valuesById[9] = "RETRIEVE_PASSWORD"] = 9;
                    values[valuesById[10] = "PAYMENT_SECURITY"] = 10;
                    values[valuesById[11] = "FAQ"] = 11;
                    values[valuesById[12] = "PERSONALIZED_H5"] = 12;
                    values[valuesById[13] = "PERSONALIZED_SWITCH"] = 13;
                    values[valuesById[14] = "FACE_PAYMENT"] = 14;
                    values[valuesById[15] = "APP_MANAGE"] = 15;
                    return values;
                })();
    
                homepage2.RedDot = (function() {
    
                    /**
                     * Properties of a RedDot.
                     * @memberof trpc.qpay.homepage2
                     * @interface IRedDot
                     * @property {number|null} [id] RedDot id
                     * @property {number|null} [appId] RedDot appId
                     * @property {trpc.qpay.homepage2.RedDot.Type|null} [type] RedDot type
                     * @property {string|null} [content] RedDot content
                     * @property {trpc.qpay.homepage2.IDateRange|null} [dateRange] RedDot dateRange
                     */
    
                    /**
                     * Constructs a new RedDot.
                     * @memberof trpc.qpay.homepage2
                     * @classdesc Represents a RedDot.
                     * @implements IRedDot
                     * @constructor
                     * @param {trpc.qpay.homepage2.IRedDot=} [properties] Properties to set
                     */
                    function RedDot(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * RedDot id.
                     * @member {number} id
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @instance
                     */
                    RedDot.prototype.id = 0;
    
                    /**
                     * RedDot appId.
                     * @member {number} appId
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @instance
                     */
                    RedDot.prototype.appId = 0;
    
                    /**
                     * RedDot type.
                     * @member {trpc.qpay.homepage2.RedDot.Type} type
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @instance
                     */
                    RedDot.prototype.type = 1;
    
                    /**
                     * RedDot content.
                     * @member {string} content
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @instance
                     */
                    RedDot.prototype.content = "";
    
                    /**
                     * RedDot dateRange.
                     * @member {trpc.qpay.homepage2.IDateRange|null|undefined} dateRange
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @instance
                     */
                    RedDot.prototype.dateRange = null;
    
                    /**
                     * Creates a new RedDot instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @static
                     * @param {trpc.qpay.homepage2.IRedDot=} [properties] Properties to set
                     * @returns {trpc.qpay.homepage2.RedDot} RedDot instance
                     */
                    RedDot.create = function create(properties) {
                        return new RedDot(properties);
                    };
    
                    /**
                     * Encodes the specified RedDot message. Does not implicitly {@link trpc.qpay.homepage2.RedDot.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @static
                     * @param {trpc.qpay.homepage2.IRedDot} message RedDot message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    RedDot.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.id);
                        if (message.appId != null && Object.hasOwnProperty.call(message, "appId"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.appId);
                        if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.type);
                        if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                            writer.uint32(/* id 4, wireType 2 =*/34).string(message.content);
                        if (message.dateRange != null && Object.hasOwnProperty.call(message, "dateRange"))
                            $root.trpc.qpay.homepage2.DateRange.encode(message.dateRange, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified RedDot message, length delimited. Does not implicitly {@link trpc.qpay.homepage2.RedDot.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @static
                     * @param {trpc.qpay.homepage2.IRedDot} message RedDot message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    RedDot.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a RedDot message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.homepage2.RedDot} RedDot
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    RedDot.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.homepage2.RedDot();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.id = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.appId = reader.int32();
                                    break;
                                }
                            case 3: {
                                    message.type = reader.int32();
                                    break;
                                }
                            case 4: {
                                    message.content = reader.string();
                                    break;
                                }
                            case 5: {
                                    message.dateRange = $root.trpc.qpay.homepage2.DateRange.decode(reader, reader.uint32());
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
                     * Decodes a RedDot message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.homepage2.RedDot} RedDot
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    RedDot.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a RedDot message.
                     * @function verify
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    RedDot.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.id != null && message.hasOwnProperty("id"))
                            if (!$util.isInteger(message.id))
                                return "id: integer expected";
                        if (message.appId != null && message.hasOwnProperty("appId"))
                            if (!$util.isInteger(message.appId))
                                return "appId: integer expected";
                        if (message.type != null && message.hasOwnProperty("type"))
                            switch (message.type) {
                            default:
                                return "type: enum value expected";
                            case 1:
                            case 2:
                            case 3:
                                break;
                            }
                        if (message.content != null && message.hasOwnProperty("content"))
                            if (!$util.isString(message.content))
                                return "content: string expected";
                        if (message.dateRange != null && message.hasOwnProperty("dateRange")) {
                            var error = $root.trpc.qpay.homepage2.DateRange.verify(message.dateRange);
                            if (error)
                                return "dateRange." + error;
                        }
                        return null;
                    };
    
                    /**
                     * Creates a RedDot message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.homepage2.RedDot} RedDot
                     */
                    RedDot.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.homepage2.RedDot)
                            return object;
                        var message = new $root.trpc.qpay.homepage2.RedDot();
                        if (object.id != null)
                            message.id = object.id | 0;
                        if (object.appId != null)
                            message.appId = object.appId | 0;
                        switch (object.type) {
                        default:
                            if (typeof object.type === "number") {
                                message.type = object.type;
                                break;
                            }
                            break;
                        case "NORMAL":
                        case 1:
                            message.type = 1;
                            break;
                        case "TEXT":
                        case 2:
                            message.type = 2;
                            break;
                        case "PICTURE":
                        case 3:
                            message.type = 3;
                            break;
                        }
                        if (object.content != null)
                            message.content = String(object.content);
                        if (object.dateRange != null) {
                            if (typeof object.dateRange !== "object")
                                throw TypeError(".trpc.qpay.homepage2.RedDot.dateRange: object expected");
                            message.dateRange = $root.trpc.qpay.homepage2.DateRange.fromObject(object.dateRange);
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a RedDot message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @static
                     * @param {trpc.qpay.homepage2.RedDot} message RedDot
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    RedDot.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.id = 0;
                            object.appId = 0;
                            object.type = options.enums === String ? "NORMAL" : 1;
                            object.content = "";
                            object.dateRange = null;
                        }
                        if (message.id != null && message.hasOwnProperty("id"))
                            object.id = message.id;
                        if (message.appId != null && message.hasOwnProperty("appId"))
                            object.appId = message.appId;
                        if (message.type != null && message.hasOwnProperty("type"))
                            object.type = options.enums === String ? $root.trpc.qpay.homepage2.RedDot.Type[message.type] === undefined ? message.type : $root.trpc.qpay.homepage2.RedDot.Type[message.type] : message.type;
                        if (message.content != null && message.hasOwnProperty("content"))
                            object.content = message.content;
                        if (message.dateRange != null && message.hasOwnProperty("dateRange"))
                            object.dateRange = $root.trpc.qpay.homepage2.DateRange.toObject(message.dateRange, options);
                        return object;
                    };
    
                    /**
                     * Converts this RedDot to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    RedDot.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for RedDot
                     * @function getTypeUrl
                     * @memberof trpc.qpay.homepage2.RedDot
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    RedDot.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.homepage2.RedDot";
                    };
    
                    /**
                     * Type enum.
                     * @name trpc.qpay.homepage2.RedDot.Type
                     * @enum {number}
                     * @property {number} NORMAL=1 NORMAL value
                     * @property {number} TEXT=2 TEXT value
                     * @property {number} PICTURE=3 PICTURE value
                     */
                    RedDot.Type = (function() {
                        var valuesById = {}, values = Object.create(valuesById);
                        values[valuesById[1] = "NORMAL"] = 1;
                        values[valuesById[2] = "TEXT"] = 2;
                        values[valuesById[3] = "PICTURE"] = 3;
                        return values;
                    })();
    
                    return RedDot;
                })();
    
                return homepage2;
            })();
    
            qpay.gateway = (function() {
    
                /**
                 * Namespace gateway.
                 * @memberof trpc.qpay
                 * @namespace
                 */
                var gateway = {};
    
                gateway.TransInfo = (function() {
    
                    /**
                     * Properties of a TransInfo.
                     * @memberof trpc.qpay.gateway
                     * @interface ITransInfo
                     * @property {string} key TransInfo key
                     * @property {Uint8Array} value TransInfo value
                     */
    
                    /**
                     * Constructs a new TransInfo.
                     * @memberof trpc.qpay.gateway
                     * @classdesc Represents a TransInfo.
                     * @implements ITransInfo
                     * @constructor
                     * @param {trpc.qpay.gateway.ITransInfo=} [properties] Properties to set
                     */
                    function TransInfo(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * TransInfo key.
                     * @member {string} key
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @instance
                     */
                    TransInfo.prototype.key = "";
    
                    /**
                     * TransInfo value.
                     * @member {Uint8Array} value
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @instance
                     */
                    TransInfo.prototype.value = $util.newBuffer([]);
    
                    /**
                     * Creates a new TransInfo instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @static
                     * @param {trpc.qpay.gateway.ITransInfo=} [properties] Properties to set
                     * @returns {trpc.qpay.gateway.TransInfo} TransInfo instance
                     */
                    TransInfo.create = function create(properties) {
                        return new TransInfo(properties);
                    };
    
                    /**
                     * Encodes the specified TransInfo message. Does not implicitly {@link trpc.qpay.gateway.TransInfo.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @static
                     * @param {trpc.qpay.gateway.ITransInfo} message TransInfo message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    TransInfo.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.key);
                        writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.value);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified TransInfo message, length delimited. Does not implicitly {@link trpc.qpay.gateway.TransInfo.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @static
                     * @param {trpc.qpay.gateway.ITransInfo} message TransInfo message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    TransInfo.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a TransInfo message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.gateway.TransInfo} TransInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    TransInfo.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.gateway.TransInfo();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.key = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.value = reader.bytes();
                                    break;
                                }
                            default:
                                reader.skipType(tag & 7);
                                break;
                            }
                        }
                        if (!message.hasOwnProperty("key"))
                            throw $util.ProtocolError("missing required 'key'", { instance: message });
                        if (!message.hasOwnProperty("value"))
                            throw $util.ProtocolError("missing required 'value'", { instance: message });
                        return message;
                    };
    
                    /**
                     * Decodes a TransInfo message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.gateway.TransInfo} TransInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    TransInfo.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a TransInfo message.
                     * @function verify
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    TransInfo.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (!$util.isString(message.key))
                            return "key: string expected";
                        if (!(message.value && typeof message.value.length === "number" || $util.isString(message.value)))
                            return "value: buffer expected";
                        return null;
                    };
    
                    /**
                     * Creates a TransInfo message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.gateway.TransInfo} TransInfo
                     */
                    TransInfo.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.gateway.TransInfo)
                            return object;
                        var message = new $root.trpc.qpay.gateway.TransInfo();
                        if (object.key != null)
                            message.key = String(object.key);
                        if (object.value != null)
                            if (typeof object.value === "string")
                                $util.base64.decode(object.value, message.value = $util.newBuffer($util.base64.length(object.value)), 0);
                            else if (object.value.length >= 0)
                                message.value = object.value;
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a TransInfo message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @static
                     * @param {trpc.qpay.gateway.TransInfo} message TransInfo
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    TransInfo.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.key = "";
                            if (options.bytes === String)
                                object.value = "";
                            else {
                                object.value = [];
                                if (options.bytes !== Array)
                                    object.value = $util.newBuffer(object.value);
                            }
                        }
                        if (message.key != null && message.hasOwnProperty("key"))
                            object.key = message.key;
                        if (message.value != null && message.hasOwnProperty("value"))
                            object.value = options.bytes === String ? $util.base64.encode(message.value, 0, message.value.length) : options.bytes === Array ? Array.prototype.slice.call(message.value) : message.value;
                        return object;
                    };
    
                    /**
                     * Converts this TransInfo to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    TransInfo.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for TransInfo
                     * @function getTypeUrl
                     * @memberof trpc.qpay.gateway.TransInfo
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    TransInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.gateway.TransInfo";
                    };
    
                    return TransInfo;
                })();
    
                gateway.ProxyReq = (function() {
    
                    /**
                     * Properties of a ProxyReq.
                     * @memberof trpc.qpay.gateway
                     * @interface IProxyReq
                     * @property {string} service ProxyReq service
                     * @property {string} method ProxyReq method
                     * @property {Uint8Array|null} [payload] ProxyReq payload
                     * @property {Array.<trpc.qpay.gateway.ITransInfo>|null} [trans] ProxyReq trans
                     */
    
                    /**
                     * Constructs a new ProxyReq.
                     * @memberof trpc.qpay.gateway
                     * @classdesc Represents a ProxyReq.
                     * @implements IProxyReq
                     * @constructor
                     * @param {trpc.qpay.gateway.IProxyReq=} [properties] Properties to set
                     */
                    function ProxyReq(properties) {
                        this.trans = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * ProxyReq service.
                     * @member {string} service
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @instance
                     */
                    ProxyReq.prototype.service = "";
    
                    /**
                     * ProxyReq method.
                     * @member {string} method
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @instance
                     */
                    ProxyReq.prototype.method = "";
    
                    /**
                     * ProxyReq payload.
                     * @member {Uint8Array} payload
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @instance
                     */
                    ProxyReq.prototype.payload = $util.newBuffer([]);
    
                    /**
                     * ProxyReq trans.
                     * @member {Array.<trpc.qpay.gateway.ITransInfo>} trans
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @instance
                     */
                    ProxyReq.prototype.trans = $util.emptyArray;
    
                    /**
                     * Creates a new ProxyReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @static
                     * @param {trpc.qpay.gateway.IProxyReq=} [properties] Properties to set
                     * @returns {trpc.qpay.gateway.ProxyReq} ProxyReq instance
                     */
                    ProxyReq.create = function create(properties) {
                        return new ProxyReq(properties);
                    };
    
                    /**
                     * Encodes the specified ProxyReq message. Does not implicitly {@link trpc.qpay.gateway.ProxyReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @static
                     * @param {trpc.qpay.gateway.IProxyReq} message ProxyReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ProxyReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.service);
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.method);
                        if (message.payload != null && Object.hasOwnProperty.call(message, "payload"))
                            writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.payload);
                        if (message.trans != null && message.trans.length)
                            for (var i = 0; i < message.trans.length; ++i)
                                $root.trpc.qpay.gateway.TransInfo.encode(message.trans[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
                        return writer;
                    };
    
                    /**
                     * Encodes the specified ProxyReq message, length delimited. Does not implicitly {@link trpc.qpay.gateway.ProxyReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @static
                     * @param {trpc.qpay.gateway.IProxyReq} message ProxyReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ProxyReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a ProxyReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.gateway.ProxyReq} ProxyReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ProxyReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.gateway.ProxyReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.service = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.method = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.payload = reader.bytes();
                                    break;
                                }
                            case 4: {
                                    if (!(message.trans && message.trans.length))
                                        message.trans = [];
                                    message.trans.push($root.trpc.qpay.gateway.TransInfo.decode(reader, reader.uint32()));
                                    break;
                                }
                            default:
                                reader.skipType(tag & 7);
                                break;
                            }
                        }
                        if (!message.hasOwnProperty("service"))
                            throw $util.ProtocolError("missing required 'service'", { instance: message });
                        if (!message.hasOwnProperty("method"))
                            throw $util.ProtocolError("missing required 'method'", { instance: message });
                        return message;
                    };
    
                    /**
                     * Decodes a ProxyReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.gateway.ProxyReq} ProxyReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ProxyReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a ProxyReq message.
                     * @function verify
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    ProxyReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (!$util.isString(message.service))
                            return "service: string expected";
                        if (!$util.isString(message.method))
                            return "method: string expected";
                        if (message.payload != null && message.hasOwnProperty("payload"))
                            if (!(message.payload && typeof message.payload.length === "number" || $util.isString(message.payload)))
                                return "payload: buffer expected";
                        if (message.trans != null && message.hasOwnProperty("trans")) {
                            if (!Array.isArray(message.trans))
                                return "trans: array expected";
                            for (var i = 0; i < message.trans.length; ++i) {
                                var error = $root.trpc.qpay.gateway.TransInfo.verify(message.trans[i]);
                                if (error)
                                    return "trans." + error;
                            }
                        }
                        return null;
                    };
    
                    /**
                     * Creates a ProxyReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.gateway.ProxyReq} ProxyReq
                     */
                    ProxyReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.gateway.ProxyReq)
                            return object;
                        var message = new $root.trpc.qpay.gateway.ProxyReq();
                        if (object.service != null)
                            message.service = String(object.service);
                        if (object.method != null)
                            message.method = String(object.method);
                        if (object.payload != null)
                            if (typeof object.payload === "string")
                                $util.base64.decode(object.payload, message.payload = $util.newBuffer($util.base64.length(object.payload)), 0);
                            else if (object.payload.length >= 0)
                                message.payload = object.payload;
                        if (object.trans) {
                            if (!Array.isArray(object.trans))
                                throw TypeError(".trpc.qpay.gateway.ProxyReq.trans: array expected");
                            message.trans = [];
                            for (var i = 0; i < object.trans.length; ++i) {
                                if (typeof object.trans[i] !== "object")
                                    throw TypeError(".trpc.qpay.gateway.ProxyReq.trans: object expected");
                                message.trans[i] = $root.trpc.qpay.gateway.TransInfo.fromObject(object.trans[i]);
                            }
                        }
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a ProxyReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @static
                     * @param {trpc.qpay.gateway.ProxyReq} message ProxyReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    ProxyReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults)
                            object.trans = [];
                        if (options.defaults) {
                            object.service = "";
                            object.method = "";
                            if (options.bytes === String)
                                object.payload = "";
                            else {
                                object.payload = [];
                                if (options.bytes !== Array)
                                    object.payload = $util.newBuffer(object.payload);
                            }
                        }
                        if (message.service != null && message.hasOwnProperty("service"))
                            object.service = message.service;
                        if (message.method != null && message.hasOwnProperty("method"))
                            object.method = message.method;
                        if (message.payload != null && message.hasOwnProperty("payload"))
                            object.payload = options.bytes === String ? $util.base64.encode(message.payload, 0, message.payload.length) : options.bytes === Array ? Array.prototype.slice.call(message.payload) : message.payload;
                        if (message.trans && message.trans.length) {
                            object.trans = [];
                            for (var j = 0; j < message.trans.length; ++j)
                                object.trans[j] = $root.trpc.qpay.gateway.TransInfo.toObject(message.trans[j], options);
                        }
                        return object;
                    };
    
                    /**
                     * Converts this ProxyReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    ProxyReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for ProxyReq
                     * @function getTypeUrl
                     * @memberof trpc.qpay.gateway.ProxyReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    ProxyReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.gateway.ProxyReq";
                    };
    
                    return ProxyReq;
                })();
    
                gateway.ProxyRsp = (function() {
    
                    /**
                     * Properties of a ProxyRsp.
                     * @memberof trpc.qpay.gateway
                     * @interface IProxyRsp
                     * @property {number|null} [retcode] ProxyRsp retcode
                     * @property {string|null} [retmsg] ProxyRsp retmsg
                     * @property {Uint8Array|null} [payload] ProxyRsp payload
                     * @property {number|Long|null} [ts] ProxyRsp ts
                     * @property {Array.<trpc.qpay.gateway.ITransInfo>|null} [trans] ProxyRsp trans
                     * @property {Uint8Array|null} [err] ProxyRsp err
                     */
    
                    /**
                     * Constructs a new ProxyRsp.
                     * @memberof trpc.qpay.gateway
                     * @classdesc Represents a ProxyRsp.
                     * @implements IProxyRsp
                     * @constructor
                     * @param {trpc.qpay.gateway.IProxyRsp=} [properties] Properties to set
                     */
                    function ProxyRsp(properties) {
                        this.trans = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * ProxyRsp retcode.
                     * @member {number} retcode
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @instance
                     */
                    ProxyRsp.prototype.retcode = 0;
    
                    /**
                     * ProxyRsp retmsg.
                     * @member {string} retmsg
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @instance
                     */
                    ProxyRsp.prototype.retmsg = "";
    
                    /**
                     * ProxyRsp payload.
                     * @member {Uint8Array} payload
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @instance
                     */
                    ProxyRsp.prototype.payload = $util.newBuffer([]);
    
                    /**
                     * ProxyRsp ts.
                     * @member {number|Long} ts
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @instance
                     */
                    ProxyRsp.prototype.ts = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                    /**
                     * ProxyRsp trans.
                     * @member {Array.<trpc.qpay.gateway.ITransInfo>} trans
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @instance
                     */
                    ProxyRsp.prototype.trans = $util.emptyArray;
    
                    /**
                     * ProxyRsp err.
                     * @member {Uint8Array} err
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @instance
                     */
                    ProxyRsp.prototype.err = $util.newBuffer([]);
    
                    /**
                     * Creates a new ProxyRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @static
                     * @param {trpc.qpay.gateway.IProxyRsp=} [properties] Properties to set
                     * @returns {trpc.qpay.gateway.ProxyRsp} ProxyRsp instance
                     */
                    ProxyRsp.create = function create(properties) {
                        return new ProxyRsp(properties);
                    };
    
                    /**
                     * Encodes the specified ProxyRsp message. Does not implicitly {@link trpc.qpay.gateway.ProxyRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @static
                     * @param {trpc.qpay.gateway.IProxyRsp} message ProxyRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ProxyRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.retcode != null && Object.hasOwnProperty.call(message, "retcode"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.retcode);
                        if (message.retmsg != null && Object.hasOwnProperty.call(message, "retmsg"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.retmsg);
                        if (message.payload != null && Object.hasOwnProperty.call(message, "payload"))
                            writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.payload);
                        if (message.ts != null && Object.hasOwnProperty.call(message, "ts"))
                            writer.uint32(/* id 4, wireType 0 =*/32).int64(message.ts);
                        if (message.trans != null && message.trans.length)
                            for (var i = 0; i < message.trans.length; ++i)
                                $root.trpc.qpay.gateway.TransInfo.encode(message.trans[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
                        if (message.err != null && Object.hasOwnProperty.call(message, "err"))
                            writer.uint32(/* id 6, wireType 2 =*/50).bytes(message.err);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified ProxyRsp message, length delimited. Does not implicitly {@link trpc.qpay.gateway.ProxyRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @static
                     * @param {trpc.qpay.gateway.IProxyRsp} message ProxyRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ProxyRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a ProxyRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.gateway.ProxyRsp} ProxyRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ProxyRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.gateway.ProxyRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.retcode = reader.int32();
                                    break;
                                }
                            case 2: {
                                    message.retmsg = reader.string();
                                    break;
                                }
                            case 3: {
                                    message.payload = reader.bytes();
                                    break;
                                }
                            case 4: {
                                    message.ts = reader.int64();
                                    break;
                                }
                            case 5: {
                                    if (!(message.trans && message.trans.length))
                                        message.trans = [];
                                    message.trans.push($root.trpc.qpay.gateway.TransInfo.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 6: {
                                    message.err = reader.bytes();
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
                     * Decodes a ProxyRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.gateway.ProxyRsp} ProxyRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ProxyRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a ProxyRsp message.
                     * @function verify
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    ProxyRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.retcode != null && message.hasOwnProperty("retcode"))
                            if (!$util.isInteger(message.retcode))
                                return "retcode: integer expected";
                        if (message.retmsg != null && message.hasOwnProperty("retmsg"))
                            if (!$util.isString(message.retmsg))
                                return "retmsg: string expected";
                        if (message.payload != null && message.hasOwnProperty("payload"))
                            if (!(message.payload && typeof message.payload.length === "number" || $util.isString(message.payload)))
                                return "payload: buffer expected";
                        if (message.ts != null && message.hasOwnProperty("ts"))
                            if (!$util.isInteger(message.ts) && !(message.ts && $util.isInteger(message.ts.low) && $util.isInteger(message.ts.high)))
                                return "ts: integer|Long expected";
                        if (message.trans != null && message.hasOwnProperty("trans")) {
                            if (!Array.isArray(message.trans))
                                return "trans: array expected";
                            for (var i = 0; i < message.trans.length; ++i) {
                                var error = $root.trpc.qpay.gateway.TransInfo.verify(message.trans[i]);
                                if (error)
                                    return "trans." + error;
                            }
                        }
                        if (message.err != null && message.hasOwnProperty("err"))
                            if (!(message.err && typeof message.err.length === "number" || $util.isString(message.err)))
                                return "err: buffer expected";
                        return null;
                    };
    
                    /**
                     * Creates a ProxyRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.gateway.ProxyRsp} ProxyRsp
                     */
                    ProxyRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.gateway.ProxyRsp)
                            return object;
                        var message = new $root.trpc.qpay.gateway.ProxyRsp();
                        if (object.retcode != null)
                            message.retcode = object.retcode | 0;
                        if (object.retmsg != null)
                            message.retmsg = String(object.retmsg);
                        if (object.payload != null)
                            if (typeof object.payload === "string")
                                $util.base64.decode(object.payload, message.payload = $util.newBuffer($util.base64.length(object.payload)), 0);
                            else if (object.payload.length >= 0)
                                message.payload = object.payload;
                        if (object.ts != null)
                            if ($util.Long)
                                (message.ts = $util.Long.fromValue(object.ts)).unsigned = false;
                            else if (typeof object.ts === "string")
                                message.ts = parseInt(object.ts, 10);
                            else if (typeof object.ts === "number")
                                message.ts = object.ts;
                            else if (typeof object.ts === "object")
                                message.ts = new $util.LongBits(object.ts.low >>> 0, object.ts.high >>> 0).toNumber();
                        if (object.trans) {
                            if (!Array.isArray(object.trans))
                                throw TypeError(".trpc.qpay.gateway.ProxyRsp.trans: array expected");
                            message.trans = [];
                            for (var i = 0; i < object.trans.length; ++i) {
                                if (typeof object.trans[i] !== "object")
                                    throw TypeError(".trpc.qpay.gateway.ProxyRsp.trans: object expected");
                                message.trans[i] = $root.trpc.qpay.gateway.TransInfo.fromObject(object.trans[i]);
                            }
                        }
                        if (object.err != null)
                            if (typeof object.err === "string")
                                $util.base64.decode(object.err, message.err = $util.newBuffer($util.base64.length(object.err)), 0);
                            else if (object.err.length >= 0)
                                message.err = object.err;
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a ProxyRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @static
                     * @param {trpc.qpay.gateway.ProxyRsp} message ProxyRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    ProxyRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults)
                            object.trans = [];
                        if (options.defaults) {
                            object.retcode = 0;
                            object.retmsg = "";
                            if (options.bytes === String)
                                object.payload = "";
                            else {
                                object.payload = [];
                                if (options.bytes !== Array)
                                    object.payload = $util.newBuffer(object.payload);
                            }
                            if ($util.Long) {
                                var long = new $util.Long(0, 0, false);
                                object.ts = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                            } else
                                object.ts = options.longs === String ? "0" : 0;
                            if (options.bytes === String)
                                object.err = "";
                            else {
                                object.err = [];
                                if (options.bytes !== Array)
                                    object.err = $util.newBuffer(object.err);
                            }
                        }
                        if (message.retcode != null && message.hasOwnProperty("retcode"))
                            object.retcode = message.retcode;
                        if (message.retmsg != null && message.hasOwnProperty("retmsg"))
                            object.retmsg = message.retmsg;
                        if (message.payload != null && message.hasOwnProperty("payload"))
                            object.payload = options.bytes === String ? $util.base64.encode(message.payload, 0, message.payload.length) : options.bytes === Array ? Array.prototype.slice.call(message.payload) : message.payload;
                        if (message.ts != null && message.hasOwnProperty("ts"))
                            if (typeof message.ts === "number")
                                object.ts = options.longs === String ? String(message.ts) : message.ts;
                            else
                                object.ts = options.longs === String ? $util.Long.prototype.toString.call(message.ts) : options.longs === Number ? new $util.LongBits(message.ts.low >>> 0, message.ts.high >>> 0).toNumber() : message.ts;
                        if (message.trans && message.trans.length) {
                            object.trans = [];
                            for (var j = 0; j < message.trans.length; ++j)
                                object.trans[j] = $root.trpc.qpay.gateway.TransInfo.toObject(message.trans[j], options);
                        }
                        if (message.err != null && message.hasOwnProperty("err"))
                            object.err = options.bytes === String ? $util.base64.encode(message.err, 0, message.err.length) : options.bytes === Array ? Array.prototype.slice.call(message.err) : message.err;
                        return object;
                    };
    
                    /**
                     * Converts this ProxyRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    ProxyRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for ProxyRsp
                     * @function getTypeUrl
                     * @memberof trpc.qpay.gateway.ProxyRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    ProxyRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.gateway.ProxyRsp";
                    };
    
                    return ProxyRsp;
                })();
    
                gateway.ButtonInfo = (function() {
    
                    /**
                     * Properties of a ButtonInfo.
                     * @memberof trpc.qpay.gateway
                     * @interface IButtonInfo
                     * @property {string|null} [text] ButtonInfo text
                     * @property {string|null} [url] ButtonInfo url
                     */
    
                    /**
                     * Constructs a new ButtonInfo.
                     * @memberof trpc.qpay.gateway
                     * @classdesc Represents a ButtonInfo.
                     * @implements IButtonInfo
                     * @constructor
                     * @param {trpc.qpay.gateway.IButtonInfo=} [properties] Properties to set
                     */
                    function ButtonInfo(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * ButtonInfo text.
                     * @member {string} text
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @instance
                     */
                    ButtonInfo.prototype.text = "";
    
                    /**
                     * ButtonInfo url.
                     * @member {string} url
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @instance
                     */
                    ButtonInfo.prototype.url = "";
    
                    /**
                     * Creates a new ButtonInfo instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @static
                     * @param {trpc.qpay.gateway.IButtonInfo=} [properties] Properties to set
                     * @returns {trpc.qpay.gateway.ButtonInfo} ButtonInfo instance
                     */
                    ButtonInfo.create = function create(properties) {
                        return new ButtonInfo(properties);
                    };
    
                    /**
                     * Encodes the specified ButtonInfo message. Does not implicitly {@link trpc.qpay.gateway.ButtonInfo.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @static
                     * @param {trpc.qpay.gateway.IButtonInfo} message ButtonInfo message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ButtonInfo.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.text != null && Object.hasOwnProperty.call(message, "text"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.text);
                        if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                            writer.uint32(/* id 2, wireType 2 =*/18).string(message.url);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified ButtonInfo message, length delimited. Does not implicitly {@link trpc.qpay.gateway.ButtonInfo.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @static
                     * @param {trpc.qpay.gateway.IButtonInfo} message ButtonInfo message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ButtonInfo.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes a ButtonInfo message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.gateway.ButtonInfo} ButtonInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ButtonInfo.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.gateway.ButtonInfo();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.text = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.url = reader.string();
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
                     * Decodes a ButtonInfo message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.gateway.ButtonInfo} ButtonInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ButtonInfo.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies a ButtonInfo message.
                     * @function verify
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    ButtonInfo.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.text != null && message.hasOwnProperty("text"))
                            if (!$util.isString(message.text))
                                return "text: string expected";
                        if (message.url != null && message.hasOwnProperty("url"))
                            if (!$util.isString(message.url))
                                return "url: string expected";
                        return null;
                    };
    
                    /**
                     * Creates a ButtonInfo message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.gateway.ButtonInfo} ButtonInfo
                     */
                    ButtonInfo.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.gateway.ButtonInfo)
                            return object;
                        var message = new $root.trpc.qpay.gateway.ButtonInfo();
                        if (object.text != null)
                            message.text = String(object.text);
                        if (object.url != null)
                            message.url = String(object.url);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from a ButtonInfo message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @static
                     * @param {trpc.qpay.gateway.ButtonInfo} message ButtonInfo
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    ButtonInfo.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults) {
                            object.text = "";
                            object.url = "";
                        }
                        if (message.text != null && message.hasOwnProperty("text"))
                            object.text = message.text;
                        if (message.url != null && message.hasOwnProperty("url"))
                            object.url = message.url;
                        return object;
                    };
    
                    /**
                     * Converts this ButtonInfo to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    ButtonInfo.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for ButtonInfo
                     * @function getTypeUrl
                     * @memberof trpc.qpay.gateway.ButtonInfo
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    ButtonInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.gateway.ButtonInfo";
                    };
    
                    return ButtonInfo;
                })();
    
                /**
                 * ErrStyle enum.
                 * @name trpc.qpay.gateway.ErrStyle
                 * @enum {number}
                 * @property {number} ERR_STYLE_DEFAULT=0 ERR_STYLE_DEFAULT value
                 * @property {number} ERR_STYLE_TOAST=1 ERR_STYLE_TOAST value
                 * @property {number} ERR_STYLE_ALERT=2 ERR_STYLE_ALERT value
                 * @property {number} ERR_STYLE_HALF=3 ERR_STYLE_HALF value
                 * @property {number} ERR_STYLE_DIRECT=4 ERR_STYLE_DIRECT value
                 */
                gateway.ErrStyle = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "ERR_STYLE_DEFAULT"] = 0;
                    values[valuesById[1] = "ERR_STYLE_TOAST"] = 1;
                    values[valuesById[2] = "ERR_STYLE_ALERT"] = 2;
                    values[valuesById[3] = "ERR_STYLE_HALF"] = 3;
                    values[valuesById[4] = "ERR_STYLE_DIRECT"] = 4;
                    return values;
                })();
    
                /**
                 * ButtonStyle enum.
                 * @name trpc.qpay.gateway.ButtonStyle
                 * @enum {number}
                 * @property {number} BUTTON_STYLE_NONE=0 BUTTON_STYLE_NONE value
                 * @property {number} BUTTON_STYLE_SINGLE=1 BUTTON_STYLE_SINGLE value
                 * @property {number} BUTTON_STYLE_DOUBLE_LEFT_JUMP=2 BUTTON_STYLE_DOUBLE_LEFT_JUMP value
                 * @property {number} BUTTON_STYLE_DOUBLE_RIGHT_JUMP=3 BUTTON_STYLE_DOUBLE_RIGHT_JUMP value
                 * @property {number} BUTTON_STYLE_DOUBLE_BOTH_JUMP=4 BUTTON_STYLE_DOUBLE_BOTH_JUMP value
                 */
                gateway.ButtonStyle = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "BUTTON_STYLE_NONE"] = 0;
                    values[valuesById[1] = "BUTTON_STYLE_SINGLE"] = 1;
                    values[valuesById[2] = "BUTTON_STYLE_DOUBLE_LEFT_JUMP"] = 2;
                    values[valuesById[3] = "BUTTON_STYLE_DOUBLE_RIGHT_JUMP"] = 3;
                    values[valuesById[4] = "BUTTON_STYLE_DOUBLE_BOTH_JUMP"] = 4;
                    return values;
                })();
    
                /**
                 * TLSCode enum.
                 * @name trpc.qpay.gateway.TLSCode
                 * @enum {number}
                 * @property {number} TLS_CODE_DEFAULT=0 TLS_CODE_DEFAULT value
                 * @property {number} TLS_CODE_RENEGOTIATE=2 TLS_CODE_RENEGOTIATE value
                 */
                gateway.TLSCode = (function() {
                    var valuesById = {}, values = Object.create(valuesById);
                    values[valuesById[0] = "TLS_CODE_DEFAULT"] = 0;
                    values[valuesById[2] = "TLS_CODE_RENEGOTIATE"] = 2;
                    return values;
                })();
    
                gateway.ErrDetail = (function() {
    
                    /**
                     * Properties of an ErrDetail.
                     * @memberof trpc.qpay.gateway
                     * @interface IErrDetail
                     * @property {string|null} [retmsg] ErrDetail retmsg
                     * @property {trpc.qpay.gateway.ErrStyle|null} [errStyle] ErrDetail errStyle
                     * @property {trpc.qpay.gateway.ButtonStyle|null} [buttonStyle] ErrDetail buttonStyle
                     * @property {Array.<trpc.qpay.gateway.IButtonInfo>|null} [buttons] ErrDetail buttons
                     * @property {string|null} [title] ErrDetail title
                     */
    
                    /**
                     * Constructs a new ErrDetail.
                     * @memberof trpc.qpay.gateway
                     * @classdesc Represents an ErrDetail.
                     * @implements IErrDetail
                     * @constructor
                     * @param {trpc.qpay.gateway.IErrDetail=} [properties] Properties to set
                     */
                    function ErrDetail(properties) {
                        this.buttons = [];
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * ErrDetail retmsg.
                     * @member {string} retmsg
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @instance
                     */
                    ErrDetail.prototype.retmsg = "";
    
                    /**
                     * ErrDetail errStyle.
                     * @member {trpc.qpay.gateway.ErrStyle} errStyle
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @instance
                     */
                    ErrDetail.prototype.errStyle = 0;
    
                    /**
                     * ErrDetail buttonStyle.
                     * @member {trpc.qpay.gateway.ButtonStyle} buttonStyle
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @instance
                     */
                    ErrDetail.prototype.buttonStyle = 0;
    
                    /**
                     * ErrDetail buttons.
                     * @member {Array.<trpc.qpay.gateway.IButtonInfo>} buttons
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @instance
                     */
                    ErrDetail.prototype.buttons = $util.emptyArray;
    
                    /**
                     * ErrDetail title.
                     * @member {string} title
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @instance
                     */
                    ErrDetail.prototype.title = "";
    
                    /**
                     * Creates a new ErrDetail instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @static
                     * @param {trpc.qpay.gateway.IErrDetail=} [properties] Properties to set
                     * @returns {trpc.qpay.gateway.ErrDetail} ErrDetail instance
                     */
                    ErrDetail.create = function create(properties) {
                        return new ErrDetail(properties);
                    };
    
                    /**
                     * Encodes the specified ErrDetail message. Does not implicitly {@link trpc.qpay.gateway.ErrDetail.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @static
                     * @param {trpc.qpay.gateway.IErrDetail} message ErrDetail message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ErrDetail.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.retmsg != null && Object.hasOwnProperty.call(message, "retmsg"))
                            writer.uint32(/* id 1, wireType 2 =*/10).string(message.retmsg);
                        if (message.errStyle != null && Object.hasOwnProperty.call(message, "errStyle"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.errStyle);
                        if (message.buttonStyle != null && Object.hasOwnProperty.call(message, "buttonStyle"))
                            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.buttonStyle);
                        if (message.buttons != null && message.buttons.length)
                            for (var i = 0; i < message.buttons.length; ++i)
                                $root.trpc.qpay.gateway.ButtonInfo.encode(message.buttons[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
                        if (message.title != null && Object.hasOwnProperty.call(message, "title"))
                            writer.uint32(/* id 5, wireType 2 =*/42).string(message.title);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified ErrDetail message, length delimited. Does not implicitly {@link trpc.qpay.gateway.ErrDetail.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @static
                     * @param {trpc.qpay.gateway.IErrDetail} message ErrDetail message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    ErrDetail.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes an ErrDetail message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.gateway.ErrDetail} ErrDetail
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ErrDetail.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.gateway.ErrDetail();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.retmsg = reader.string();
                                    break;
                                }
                            case 2: {
                                    message.errStyle = reader.int32();
                                    break;
                                }
                            case 3: {
                                    message.buttonStyle = reader.int32();
                                    break;
                                }
                            case 4: {
                                    if (!(message.buttons && message.buttons.length))
                                        message.buttons = [];
                                    message.buttons.push($root.trpc.qpay.gateway.ButtonInfo.decode(reader, reader.uint32()));
                                    break;
                                }
                            case 5: {
                                    message.title = reader.string();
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
                     * Decodes an ErrDetail message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.gateway.ErrDetail} ErrDetail
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    ErrDetail.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies an ErrDetail message.
                     * @function verify
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    ErrDetail.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.retmsg != null && message.hasOwnProperty("retmsg"))
                            if (!$util.isString(message.retmsg))
                                return "retmsg: string expected";
                        if (message.errStyle != null && message.hasOwnProperty("errStyle"))
                            switch (message.errStyle) {
                            default:
                                return "errStyle: enum value expected";
                            case 0:
                            case 1:
                            case 2:
                            case 3:
                            case 4:
                                break;
                            }
                        if (message.buttonStyle != null && message.hasOwnProperty("buttonStyle"))
                            switch (message.buttonStyle) {
                            default:
                                return "buttonStyle: enum value expected";
                            case 0:
                            case 1:
                            case 2:
                            case 3:
                            case 4:
                                break;
                            }
                        if (message.buttons != null && message.hasOwnProperty("buttons")) {
                            if (!Array.isArray(message.buttons))
                                return "buttons: array expected";
                            for (var i = 0; i < message.buttons.length; ++i) {
                                var error = $root.trpc.qpay.gateway.ButtonInfo.verify(message.buttons[i]);
                                if (error)
                                    return "buttons." + error;
                            }
                        }
                        if (message.title != null && message.hasOwnProperty("title"))
                            if (!$util.isString(message.title))
                                return "title: string expected";
                        return null;
                    };
    
                    /**
                     * Creates an ErrDetail message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.gateway.ErrDetail} ErrDetail
                     */
                    ErrDetail.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.gateway.ErrDetail)
                            return object;
                        var message = new $root.trpc.qpay.gateway.ErrDetail();
                        if (object.retmsg != null)
                            message.retmsg = String(object.retmsg);
                        switch (object.errStyle) {
                        default:
                            if (typeof object.errStyle === "number") {
                                message.errStyle = object.errStyle;
                                break;
                            }
                            break;
                        case "ERR_STYLE_DEFAULT":
                        case 0:
                            message.errStyle = 0;
                            break;
                        case "ERR_STYLE_TOAST":
                        case 1:
                            message.errStyle = 1;
                            break;
                        case "ERR_STYLE_ALERT":
                        case 2:
                            message.errStyle = 2;
                            break;
                        case "ERR_STYLE_HALF":
                        case 3:
                            message.errStyle = 3;
                            break;
                        case "ERR_STYLE_DIRECT":
                        case 4:
                            message.errStyle = 4;
                            break;
                        }
                        switch (object.buttonStyle) {
                        default:
                            if (typeof object.buttonStyle === "number") {
                                message.buttonStyle = object.buttonStyle;
                                break;
                            }
                            break;
                        case "BUTTON_STYLE_NONE":
                        case 0:
                            message.buttonStyle = 0;
                            break;
                        case "BUTTON_STYLE_SINGLE":
                        case 1:
                            message.buttonStyle = 1;
                            break;
                        case "BUTTON_STYLE_DOUBLE_LEFT_JUMP":
                        case 2:
                            message.buttonStyle = 2;
                            break;
                        case "BUTTON_STYLE_DOUBLE_RIGHT_JUMP":
                        case 3:
                            message.buttonStyle = 3;
                            break;
                        case "BUTTON_STYLE_DOUBLE_BOTH_JUMP":
                        case 4:
                            message.buttonStyle = 4;
                            break;
                        }
                        if (object.buttons) {
                            if (!Array.isArray(object.buttons))
                                throw TypeError(".trpc.qpay.gateway.ErrDetail.buttons: array expected");
                            message.buttons = [];
                            for (var i = 0; i < object.buttons.length; ++i) {
                                if (typeof object.buttons[i] !== "object")
                                    throw TypeError(".trpc.qpay.gateway.ErrDetail.buttons: object expected");
                                message.buttons[i] = $root.trpc.qpay.gateway.ButtonInfo.fromObject(object.buttons[i]);
                            }
                        }
                        if (object.title != null)
                            message.title = String(object.title);
                        return message;
                    };
    
                    /**
                     * Creates a plain object from an ErrDetail message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @static
                     * @param {trpc.qpay.gateway.ErrDetail} message ErrDetail
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    ErrDetail.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.arrays || options.defaults)
                            object.buttons = [];
                        if (options.defaults) {
                            object.retmsg = "";
                            object.errStyle = options.enums === String ? "ERR_STYLE_DEFAULT" : 0;
                            object.buttonStyle = options.enums === String ? "BUTTON_STYLE_NONE" : 0;
                            object.title = "";
                        }
                        if (message.retmsg != null && message.hasOwnProperty("retmsg"))
                            object.retmsg = message.retmsg;
                        if (message.errStyle != null && message.hasOwnProperty("errStyle"))
                            object.errStyle = options.enums === String ? $root.trpc.qpay.gateway.ErrStyle[message.errStyle] === undefined ? message.errStyle : $root.trpc.qpay.gateway.ErrStyle[message.errStyle] : message.errStyle;
                        if (message.buttonStyle != null && message.hasOwnProperty("buttonStyle"))
                            object.buttonStyle = options.enums === String ? $root.trpc.qpay.gateway.ButtonStyle[message.buttonStyle] === undefined ? message.buttonStyle : $root.trpc.qpay.gateway.ButtonStyle[message.buttonStyle] : message.buttonStyle;
                        if (message.buttons && message.buttons.length) {
                            object.buttons = [];
                            for (var j = 0; j < message.buttons.length; ++j)
                                object.buttons[j] = $root.trpc.qpay.gateway.ButtonInfo.toObject(message.buttons[j], options);
                        }
                        if (message.title != null && message.hasOwnProperty("title"))
                            object.title = message.title;
                        return object;
                    };
    
                    /**
                     * Converts this ErrDetail to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    ErrDetail.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for ErrDetail
                     * @function getTypeUrl
                     * @memberof trpc.qpay.gateway.ErrDetail
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    ErrDetail.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.gateway.ErrDetail";
                    };
    
                    return ErrDetail;
                })();
    
                gateway.OriginCgiReq = (function() {
    
                    /**
                     * Properties of an OriginCgiReq.
                     * @memberof trpc.qpay.gateway
                     * @interface IOriginCgiReq
                     * @property {Uint8Array|null} [data] OriginCgiReq data
                     */
    
                    /**
                     * Constructs a new OriginCgiReq.
                     * @memberof trpc.qpay.gateway
                     * @classdesc Represents an OriginCgiReq.
                     * @implements IOriginCgiReq
                     * @constructor
                     * @param {trpc.qpay.gateway.IOriginCgiReq=} [properties] Properties to set
                     */
                    function OriginCgiReq(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * OriginCgiReq data.
                     * @member {Uint8Array} data
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @instance
                     */
                    OriginCgiReq.prototype.data = $util.newBuffer([]);
    
                    /**
                     * Creates a new OriginCgiReq instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @static
                     * @param {trpc.qpay.gateway.IOriginCgiReq=} [properties] Properties to set
                     * @returns {trpc.qpay.gateway.OriginCgiReq} OriginCgiReq instance
                     */
                    OriginCgiReq.create = function create(properties) {
                        return new OriginCgiReq(properties);
                    };
    
                    /**
                     * Encodes the specified OriginCgiReq message. Does not implicitly {@link trpc.qpay.gateway.OriginCgiReq.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @static
                     * @param {trpc.qpay.gateway.IOriginCgiReq} message OriginCgiReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    OriginCgiReq.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                            writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.data);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified OriginCgiReq message, length delimited. Does not implicitly {@link trpc.qpay.gateway.OriginCgiReq.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @static
                     * @param {trpc.qpay.gateway.IOriginCgiReq} message OriginCgiReq message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    OriginCgiReq.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes an OriginCgiReq message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.gateway.OriginCgiReq} OriginCgiReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    OriginCgiReq.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.gateway.OriginCgiReq();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.data = reader.bytes();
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
                     * Decodes an OriginCgiReq message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.gateway.OriginCgiReq} OriginCgiReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    OriginCgiReq.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies an OriginCgiReq message.
                     * @function verify
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    OriginCgiReq.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.data != null && message.hasOwnProperty("data"))
                            if (!(message.data && typeof message.data.length === "number" || $util.isString(message.data)))
                                return "data: buffer expected";
                        return null;
                    };
    
                    /**
                     * Creates an OriginCgiReq message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.gateway.OriginCgiReq} OriginCgiReq
                     */
                    OriginCgiReq.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.gateway.OriginCgiReq)
                            return object;
                        var message = new $root.trpc.qpay.gateway.OriginCgiReq();
                        if (object.data != null)
                            if (typeof object.data === "string")
                                $util.base64.decode(object.data, message.data = $util.newBuffer($util.base64.length(object.data)), 0);
                            else if (object.data.length >= 0)
                                message.data = object.data;
                        return message;
                    };
    
                    /**
                     * Creates a plain object from an OriginCgiReq message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @static
                     * @param {trpc.qpay.gateway.OriginCgiReq} message OriginCgiReq
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    OriginCgiReq.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            if (options.bytes === String)
                                object.data = "";
                            else {
                                object.data = [];
                                if (options.bytes !== Array)
                                    object.data = $util.newBuffer(object.data);
                            }
                        if (message.data != null && message.hasOwnProperty("data"))
                            object.data = options.bytes === String ? $util.base64.encode(message.data, 0, message.data.length) : options.bytes === Array ? Array.prototype.slice.call(message.data) : message.data;
                        return object;
                    };
    
                    /**
                     * Converts this OriginCgiReq to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    OriginCgiReq.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for OriginCgiReq
                     * @function getTypeUrl
                     * @memberof trpc.qpay.gateway.OriginCgiReq
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    OriginCgiReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.gateway.OriginCgiReq";
                    };
    
                    return OriginCgiReq;
                })();
    
                gateway.OriginCgiRsp = (function() {
    
                    /**
                     * Properties of an OriginCgiRsp.
                     * @memberof trpc.qpay.gateway
                     * @interface IOriginCgiRsp
                     * @property {Uint8Array|null} [data] OriginCgiRsp data
                     */
    
                    /**
                     * Constructs a new OriginCgiRsp.
                     * @memberof trpc.qpay.gateway
                     * @classdesc Represents an OriginCgiRsp.
                     * @implements IOriginCgiRsp
                     * @constructor
                     * @param {trpc.qpay.gateway.IOriginCgiRsp=} [properties] Properties to set
                     */
                    function OriginCgiRsp(properties) {
                        if (properties)
                            for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null)
                                    this[keys[i]] = properties[keys[i]];
                    }
    
                    /**
                     * OriginCgiRsp data.
                     * @member {Uint8Array} data
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @instance
                     */
                    OriginCgiRsp.prototype.data = $util.newBuffer([]);
    
                    /**
                     * Creates a new OriginCgiRsp instance using the specified properties.
                     * @function create
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @static
                     * @param {trpc.qpay.gateway.IOriginCgiRsp=} [properties] Properties to set
                     * @returns {trpc.qpay.gateway.OriginCgiRsp} OriginCgiRsp instance
                     */
                    OriginCgiRsp.create = function create(properties) {
                        return new OriginCgiRsp(properties);
                    };
    
                    /**
                     * Encodes the specified OriginCgiRsp message. Does not implicitly {@link trpc.qpay.gateway.OriginCgiRsp.verify|verify} messages.
                     * @function encode
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @static
                     * @param {trpc.qpay.gateway.IOriginCgiRsp} message OriginCgiRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    OriginCgiRsp.encode = function encode(message, writer) {
                        if (!writer)
                            writer = $Writer.create();
                        if (message.data != null && Object.hasOwnProperty.call(message, "data"))
                            writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.data);
                        return writer;
                    };
    
                    /**
                     * Encodes the specified OriginCgiRsp message, length delimited. Does not implicitly {@link trpc.qpay.gateway.OriginCgiRsp.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @static
                     * @param {trpc.qpay.gateway.IOriginCgiRsp} message OriginCgiRsp message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    OriginCgiRsp.encodeDelimited = function encodeDelimited(message, writer) {
                        return this.encode(message, writer).ldelim();
                    };
    
                    /**
                     * Decodes an OriginCgiRsp message from the specified reader or buffer.
                     * @function decode
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {trpc.qpay.gateway.OriginCgiRsp} OriginCgiRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    OriginCgiRsp.decode = function decode(reader, length) {
                        if (!(reader instanceof $Reader))
                            reader = $Reader.create(reader);
                        var end = length === undefined ? reader.len : reader.pos + length, message = new $root.trpc.qpay.gateway.OriginCgiRsp();
                        while (reader.pos < end) {
                            var tag = reader.uint32();
                            switch (tag >>> 3) {
                            case 1: {
                                    message.data = reader.bytes();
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
                     * Decodes an OriginCgiRsp message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {trpc.qpay.gateway.OriginCgiRsp} OriginCgiRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    OriginCgiRsp.decodeDelimited = function decodeDelimited(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.uint32());
                    };
    
                    /**
                     * Verifies an OriginCgiRsp message.
                     * @function verify
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    OriginCgiRsp.verify = function verify(message) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (message.data != null && message.hasOwnProperty("data"))
                            if (!(message.data && typeof message.data.length === "number" || $util.isString(message.data)))
                                return "data: buffer expected";
                        return null;
                    };
    
                    /**
                     * Creates an OriginCgiRsp message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {trpc.qpay.gateway.OriginCgiRsp} OriginCgiRsp
                     */
                    OriginCgiRsp.fromObject = function fromObject(object) {
                        if (object instanceof $root.trpc.qpay.gateway.OriginCgiRsp)
                            return object;
                        var message = new $root.trpc.qpay.gateway.OriginCgiRsp();
                        if (object.data != null)
                            if (typeof object.data === "string")
                                $util.base64.decode(object.data, message.data = $util.newBuffer($util.base64.length(object.data)), 0);
                            else if (object.data.length >= 0)
                                message.data = object.data;
                        return message;
                    };
    
                    /**
                     * Creates a plain object from an OriginCgiRsp message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @static
                     * @param {trpc.qpay.gateway.OriginCgiRsp} message OriginCgiRsp
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    OriginCgiRsp.toObject = function toObject(message, options) {
                        if (!options)
                            options = {};
                        var object = {};
                        if (options.defaults)
                            if (options.bytes === String)
                                object.data = "";
                            else {
                                object.data = [];
                                if (options.bytes !== Array)
                                    object.data = $util.newBuffer(object.data);
                            }
                        if (message.data != null && message.hasOwnProperty("data"))
                            object.data = options.bytes === String ? $util.base64.encode(message.data, 0, message.data.length) : options.bytes === Array ? Array.prototype.slice.call(message.data) : message.data;
                        return object;
                    };
    
                    /**
                     * Converts this OriginCgiRsp to JSON.
                     * @function toJSON
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    OriginCgiRsp.prototype.toJSON = function toJSON() {
                        return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                    };
    
                    /**
                     * Gets the default type url for OriginCgiRsp
                     * @function getTypeUrl
                     * @memberof trpc.qpay.gateway.OriginCgiRsp
                     * @static
                     * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns {string} The default type url
                     */
                    OriginCgiRsp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                        if (typeUrlPrefix === undefined) {
                            typeUrlPrefix = "type.googleapis.com";
                        }
                        return typeUrlPrefix + "/trpc.qpay.gateway.OriginCgiRsp";
                    };
    
                    return OriginCgiRsp;
                })();
    
                return gateway;
            })();
    
            return qpay;
        })();
    
        return trpc;
    })();

    return $root;
});
