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
    var $root = $protobuf.roots.push || ($protobuf.roots.push = {});
    
    $root.com = (function() {
    
        /**
         * Namespace com.
         * @exports com
         * @namespace
         */
        var com = {};
    
        com.tencent = (function() {
    
            /**
             * Namespace tencent.
             * @memberof com
             * @namespace
             */
            var tencent = {};
    
            tencent.push = (function() {
    
                /**
                 * Namespace push.
                 * @memberof com.tencent
                 * @namespace
                 */
                var push = {};
    
                push.pb = (function() {
    
                    /**
                     * Namespace pb.
                     * @memberof com.tencent.push
                     * @namespace
                     */
                    var pb = {};
    
                    pb.SetTokenReq = (function() {
    
                        /**
                         * Properties of a SetTokenReq.
                         * @memberof com.tencent.push.pb
                         * @interface ISetTokenReq
                         * @property {number|Long} uin SetTokenReq uin
                         * @property {Array.<number>|null} [voipToken] SetTokenReq voipToken
                         * @property {Array.<number>|null} [tokenId] SetTokenReq tokenId
                         * @property {Uint8Array|null} [newToken] SetTokenReq newToken
                         * @property {Uint8Array|null} [newVoipToken] SetTokenReq newVoipToken
                         * @property {Array.<number>|null} [voipFlag] SetTokenReq voipFlag
                         * @property {number|null} [photoPush] SetTokenReq photoPush
                         * @property {number|null} [scenes] SetTokenReq scenes
                         * @property {number|null} [pushMsg] SetTokenReq pushMsg
                         * @property {number|null} [pushQzone] SetTokenReq pushQzone
                         * @property {string|null} [pushSound] SetTokenReq pushSound
                         * @property {string|null} [emptySound] SetTokenReq emptySound
                         * @property {string|null} [videoSound] SetTokenReq videoSound
                         * @property {number|null} [enterVersion] SetTokenReq enterVersion
                         * @property {number|null} [groupProSwitch] SetTokenReq groupProSwitch
                         * @property {string|null} [devType] SetTokenReq devType
                         * @property {string|null} [osVersion] SetTokenReq osVersion
                         * @property {number|null} [notifySwitch] SetTokenReq notifySwitch
                         * @property {number|null} [bindUinNotifySwitch] SetTokenReq bindUinNotifySwitch
                         */
    
                        /**
                         * Constructs a new SetTokenReq.
                         * @memberof com.tencent.push.pb
                         * @classdesc Represents a SetTokenReq.
                         * @implements ISetTokenReq
                         * @constructor
                         * @param {com.tencent.push.pb.ISetTokenReq=} [properties] Properties to set
                         */
                        function SetTokenReq(properties) {
                            this.voipToken = [];
                            this.tokenId = [];
                            this.voipFlag = [];
                            if (properties)
                                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null)
                                        this[keys[i]] = properties[keys[i]];
                        }
    
                        /**
                         * SetTokenReq uin.
                         * @member {number|Long} uin
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.uin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;
    
                        /**
                         * SetTokenReq voipToken.
                         * @member {Array.<number>} voipToken
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.voipToken = $util.emptyArray;
    
                        /**
                         * SetTokenReq tokenId.
                         * @member {Array.<number>} tokenId
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.tokenId = $util.emptyArray;
    
                        /**
                         * SetTokenReq newToken.
                         * @member {Uint8Array} newToken
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.newToken = $util.newBuffer([]);
    
                        /**
                         * SetTokenReq newVoipToken.
                         * @member {Uint8Array} newVoipToken
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.newVoipToken = $util.newBuffer([]);
    
                        /**
                         * SetTokenReq voipFlag.
                         * @member {Array.<number>} voipFlag
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.voipFlag = $util.emptyArray;
    
                        /**
                         * SetTokenReq photoPush.
                         * @member {number} photoPush
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.photoPush = 0;
    
                        /**
                         * SetTokenReq scenes.
                         * @member {number} scenes
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.scenes = 0;
    
                        /**
                         * SetTokenReq pushMsg.
                         * @member {number} pushMsg
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.pushMsg = 0;
    
                        /**
                         * SetTokenReq pushQzone.
                         * @member {number} pushQzone
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.pushQzone = 0;
    
                        /**
                         * SetTokenReq pushSound.
                         * @member {string} pushSound
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.pushSound = "";
    
                        /**
                         * SetTokenReq emptySound.
                         * @member {string} emptySound
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.emptySound = "";
    
                        /**
                         * SetTokenReq videoSound.
                         * @member {string} videoSound
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.videoSound = "";
    
                        /**
                         * SetTokenReq enterVersion.
                         * @member {number} enterVersion
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.enterVersion = 0;
    
                        /**
                         * SetTokenReq groupProSwitch.
                         * @member {number} groupProSwitch
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.groupProSwitch = 0;
    
                        /**
                         * SetTokenReq devType.
                         * @member {string} devType
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.devType = "";
    
                        /**
                         * SetTokenReq osVersion.
                         * @member {string} osVersion
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.osVersion = "";
    
                        /**
                         * SetTokenReq notifySwitch.
                         * @member {number} notifySwitch
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.notifySwitch = 0;
    
                        /**
                         * SetTokenReq bindUinNotifySwitch.
                         * @member {number} bindUinNotifySwitch
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         */
                        SetTokenReq.prototype.bindUinNotifySwitch = 0;
    
                        /**
                         * Creates a new SetTokenReq instance using the specified properties.
                         * @function create
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @static
                         * @param {com.tencent.push.pb.ISetTokenReq=} [properties] Properties to set
                         * @returns {com.tencent.push.pb.SetTokenReq} SetTokenReq instance
                         */
                        SetTokenReq.create = function create(properties) {
                            return new SetTokenReq(properties);
                        };
    
                        /**
                         * Encodes the specified SetTokenReq message. Does not implicitly {@link com.tencent.push.pb.SetTokenReq.verify|verify} messages.
                         * @function encode
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @static
                         * @param {com.tencent.push.pb.ISetTokenReq} message SetTokenReq message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        SetTokenReq.encode = function encode(message, writer) {
                            if (!writer)
                                writer = $Writer.create();
                            writer.uint32(/* id 170001, wireType 0 =*/1360008).uint64(message.uin);
                            if (message.voipToken != null && message.voipToken.length)
                                for (var i = 0; i < message.voipToken.length; ++i)
                                    writer.uint32(/* id 170002, wireType 0 =*/1360016).int32(message.voipToken[i]);
                            if (message.tokenId != null && message.tokenId.length)
                                for (var i = 0; i < message.tokenId.length; ++i)
                                    writer.uint32(/* id 170003, wireType 0 =*/1360024).int32(message.tokenId[i]);
                            if (message.newToken != null && Object.hasOwnProperty.call(message, "newToken"))
                                writer.uint32(/* id 170004, wireType 2 =*/1360034).bytes(message.newToken);
                            if (message.newVoipToken != null && Object.hasOwnProperty.call(message, "newVoipToken"))
                                writer.uint32(/* id 170005, wireType 2 =*/1360042).bytes(message.newVoipToken);
                            if (message.voipFlag != null && message.voipFlag.length)
                                for (var i = 0; i < message.voipFlag.length; ++i)
                                    writer.uint32(/* id 170006, wireType 0 =*/1360048).int32(message.voipFlag[i]);
                            if (message.photoPush != null && Object.hasOwnProperty.call(message, "photoPush"))
                                writer.uint32(/* id 170007, wireType 0 =*/1360056).int32(message.photoPush);
                            if (message.scenes != null && Object.hasOwnProperty.call(message, "scenes"))
                                writer.uint32(/* id 170008, wireType 0 =*/1360064).int32(message.scenes);
                            if (message.pushMsg != null && Object.hasOwnProperty.call(message, "pushMsg"))
                                writer.uint32(/* id 170009, wireType 0 =*/1360072).int32(message.pushMsg);
                            if (message.pushQzone != null && Object.hasOwnProperty.call(message, "pushQzone"))
                                writer.uint32(/* id 170010, wireType 0 =*/1360080).int32(message.pushQzone);
                            if (message.pushSound != null && Object.hasOwnProperty.call(message, "pushSound"))
                                writer.uint32(/* id 170011, wireType 2 =*/1360090).string(message.pushSound);
                            if (message.emptySound != null && Object.hasOwnProperty.call(message, "emptySound"))
                                writer.uint32(/* id 170012, wireType 2 =*/1360098).string(message.emptySound);
                            if (message.videoSound != null && Object.hasOwnProperty.call(message, "videoSound"))
                                writer.uint32(/* id 170013, wireType 2 =*/1360106).string(message.videoSound);
                            if (message.enterVersion != null && Object.hasOwnProperty.call(message, "enterVersion"))
                                writer.uint32(/* id 170014, wireType 0 =*/1360112).int32(message.enterVersion);
                            if (message.groupProSwitch != null && Object.hasOwnProperty.call(message, "groupProSwitch"))
                                writer.uint32(/* id 170015, wireType 0 =*/1360120).uint32(message.groupProSwitch);
                            if (message.devType != null && Object.hasOwnProperty.call(message, "devType"))
                                writer.uint32(/* id 170016, wireType 2 =*/1360130).string(message.devType);
                            if (message.osVersion != null && Object.hasOwnProperty.call(message, "osVersion"))
                                writer.uint32(/* id 170017, wireType 2 =*/1360138).string(message.osVersion);
                            if (message.notifySwitch != null && Object.hasOwnProperty.call(message, "notifySwitch"))
                                writer.uint32(/* id 170018, wireType 0 =*/1360144).int32(message.notifySwitch);
                            if (message.bindUinNotifySwitch != null && Object.hasOwnProperty.call(message, "bindUinNotifySwitch"))
                                writer.uint32(/* id 170019, wireType 0 =*/1360152).int32(message.bindUinNotifySwitch);
                            return writer;
                        };
    
                        /**
                         * Encodes the specified SetTokenReq message, length delimited. Does not implicitly {@link com.tencent.push.pb.SetTokenReq.verify|verify} messages.
                         * @function encodeDelimited
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @static
                         * @param {com.tencent.push.pb.ISetTokenReq} message SetTokenReq message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        SetTokenReq.encodeDelimited = function encodeDelimited(message, writer) {
                            return this.encode(message, writer).ldelim();
                        };
    
                        /**
                         * Decodes a SetTokenReq message from the specified reader or buffer.
                         * @function decode
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {com.tencent.push.pb.SetTokenReq} SetTokenReq
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        SetTokenReq.decode = function decode(reader, length) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.com.tencent.push.pb.SetTokenReq();
                            while (reader.pos < end) {
                                var tag = reader.uint32();
                                switch (tag >>> 3) {
                                case 170001: {
                                        message.uin = reader.uint64();
                                        break;
                                    }
                                case 170002: {
                                        if (!(message.voipToken && message.voipToken.length))
                                            message.voipToken = [];
                                        if ((tag & 7) === 2) {
                                            var end2 = reader.uint32() + reader.pos;
                                            while (reader.pos < end2)
                                                message.voipToken.push(reader.int32());
                                        } else
                                            message.voipToken.push(reader.int32());
                                        break;
                                    }
                                case 170003: {
                                        if (!(message.tokenId && message.tokenId.length))
                                            message.tokenId = [];
                                        if ((tag & 7) === 2) {
                                            var end2 = reader.uint32() + reader.pos;
                                            while (reader.pos < end2)
                                                message.tokenId.push(reader.int32());
                                        } else
                                            message.tokenId.push(reader.int32());
                                        break;
                                    }
                                case 170004: {
                                        message.newToken = reader.bytes();
                                        break;
                                    }
                                case 170005: {
                                        message.newVoipToken = reader.bytes();
                                        break;
                                    }
                                case 170006: {
                                        if (!(message.voipFlag && message.voipFlag.length))
                                            message.voipFlag = [];
                                        if ((tag & 7) === 2) {
                                            var end2 = reader.uint32() + reader.pos;
                                            while (reader.pos < end2)
                                                message.voipFlag.push(reader.int32());
                                        } else
                                            message.voipFlag.push(reader.int32());
                                        break;
                                    }
                                case 170007: {
                                        message.photoPush = reader.int32();
                                        break;
                                    }
                                case 170008: {
                                        message.scenes = reader.int32();
                                        break;
                                    }
                                case 170009: {
                                        message.pushMsg = reader.int32();
                                        break;
                                    }
                                case 170010: {
                                        message.pushQzone = reader.int32();
                                        break;
                                    }
                                case 170011: {
                                        message.pushSound = reader.string();
                                        break;
                                    }
                                case 170012: {
                                        message.emptySound = reader.string();
                                        break;
                                    }
                                case 170013: {
                                        message.videoSound = reader.string();
                                        break;
                                    }
                                case 170014: {
                                        message.enterVersion = reader.int32();
                                        break;
                                    }
                                case 170015: {
                                        message.groupProSwitch = reader.uint32();
                                        break;
                                    }
                                case 170016: {
                                        message.devType = reader.string();
                                        break;
                                    }
                                case 170017: {
                                        message.osVersion = reader.string();
                                        break;
                                    }
                                case 170018: {
                                        message.notifySwitch = reader.int32();
                                        break;
                                    }
                                case 170019: {
                                        message.bindUinNotifySwitch = reader.int32();
                                        break;
                                    }
                                default:
                                    reader.skipType(tag & 7);
                                    break;
                                }
                            }
                            if (!message.hasOwnProperty("uin"))
                                throw $util.ProtocolError("missing required 'uin'", { instance: message });
                            return message;
                        };
    
                        /**
                         * Decodes a SetTokenReq message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {com.tencent.push.pb.SetTokenReq} SetTokenReq
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        SetTokenReq.decodeDelimited = function decodeDelimited(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.uint32());
                        };
    
                        /**
                         * Verifies a SetTokenReq message.
                         * @function verify
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @static
                         * @param {Object.<string,*>} message Plain object to verify
                         * @returns {string|null} `null` if valid, otherwise the reason why it is not
                         */
                        SetTokenReq.verify = function verify(message) {
                            if (typeof message !== "object" || message === null)
                                return "object expected";
                            if (!$util.isInteger(message.uin) && !(message.uin && $util.isInteger(message.uin.low) && $util.isInteger(message.uin.high)))
                                return "uin: integer|Long expected";
                            if (message.voipToken != null && message.hasOwnProperty("voipToken")) {
                                if (!Array.isArray(message.voipToken))
                                    return "voipToken: array expected";
                                for (var i = 0; i < message.voipToken.length; ++i)
                                    if (!$util.isInteger(message.voipToken[i]))
                                        return "voipToken: integer[] expected";
                            }
                            if (message.tokenId != null && message.hasOwnProperty("tokenId")) {
                                if (!Array.isArray(message.tokenId))
                                    return "tokenId: array expected";
                                for (var i = 0; i < message.tokenId.length; ++i)
                                    if (!$util.isInteger(message.tokenId[i]))
                                        return "tokenId: integer[] expected";
                            }
                            if (message.newToken != null && message.hasOwnProperty("newToken"))
                                if (!(message.newToken && typeof message.newToken.length === "number" || $util.isString(message.newToken)))
                                    return "newToken: buffer expected";
                            if (message.newVoipToken != null && message.hasOwnProperty("newVoipToken"))
                                if (!(message.newVoipToken && typeof message.newVoipToken.length === "number" || $util.isString(message.newVoipToken)))
                                    return "newVoipToken: buffer expected";
                            if (message.voipFlag != null && message.hasOwnProperty("voipFlag")) {
                                if (!Array.isArray(message.voipFlag))
                                    return "voipFlag: array expected";
                                for (var i = 0; i < message.voipFlag.length; ++i)
                                    if (!$util.isInteger(message.voipFlag[i]))
                                        return "voipFlag: integer[] expected";
                            }
                            if (message.photoPush != null && message.hasOwnProperty("photoPush"))
                                if (!$util.isInteger(message.photoPush))
                                    return "photoPush: integer expected";
                            if (message.scenes != null && message.hasOwnProperty("scenes"))
                                if (!$util.isInteger(message.scenes))
                                    return "scenes: integer expected";
                            if (message.pushMsg != null && message.hasOwnProperty("pushMsg"))
                                if (!$util.isInteger(message.pushMsg))
                                    return "pushMsg: integer expected";
                            if (message.pushQzone != null && message.hasOwnProperty("pushQzone"))
                                if (!$util.isInteger(message.pushQzone))
                                    return "pushQzone: integer expected";
                            if (message.pushSound != null && message.hasOwnProperty("pushSound"))
                                if (!$util.isString(message.pushSound))
                                    return "pushSound: string expected";
                            if (message.emptySound != null && message.hasOwnProperty("emptySound"))
                                if (!$util.isString(message.emptySound))
                                    return "emptySound: string expected";
                            if (message.videoSound != null && message.hasOwnProperty("videoSound"))
                                if (!$util.isString(message.videoSound))
                                    return "videoSound: string expected";
                            if (message.enterVersion != null && message.hasOwnProperty("enterVersion"))
                                if (!$util.isInteger(message.enterVersion))
                                    return "enterVersion: integer expected";
                            if (message.groupProSwitch != null && message.hasOwnProperty("groupProSwitch"))
                                if (!$util.isInteger(message.groupProSwitch))
                                    return "groupProSwitch: integer expected";
                            if (message.devType != null && message.hasOwnProperty("devType"))
                                if (!$util.isString(message.devType))
                                    return "devType: string expected";
                            if (message.osVersion != null && message.hasOwnProperty("osVersion"))
                                if (!$util.isString(message.osVersion))
                                    return "osVersion: string expected";
                            if (message.notifySwitch != null && message.hasOwnProperty("notifySwitch"))
                                if (!$util.isInteger(message.notifySwitch))
                                    return "notifySwitch: integer expected";
                            if (message.bindUinNotifySwitch != null && message.hasOwnProperty("bindUinNotifySwitch"))
                                if (!$util.isInteger(message.bindUinNotifySwitch))
                                    return "bindUinNotifySwitch: integer expected";
                            return null;
                        };
    
                        /**
                         * Creates a SetTokenReq message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {com.tencent.push.pb.SetTokenReq} SetTokenReq
                         */
                        SetTokenReq.fromObject = function fromObject(object) {
                            if (object instanceof $root.com.tencent.push.pb.SetTokenReq)
                                return object;
                            var message = new $root.com.tencent.push.pb.SetTokenReq();
                            if (object.uin != null)
                                if ($util.Long)
                                    (message.uin = $util.Long.fromValue(object.uin)).unsigned = true;
                                else if (typeof object.uin === "string")
                                    message.uin = parseInt(object.uin, 10);
                                else if (typeof object.uin === "number")
                                    message.uin = object.uin;
                                else if (typeof object.uin === "object")
                                    message.uin = new $util.LongBits(object.uin.low >>> 0, object.uin.high >>> 0).toNumber(true);
                            if (object.voipToken) {
                                if (!Array.isArray(object.voipToken))
                                    throw TypeError(".com.tencent.push.pb.SetTokenReq.voipToken: array expected");
                                message.voipToken = [];
                                for (var i = 0; i < object.voipToken.length; ++i)
                                    message.voipToken[i] = object.voipToken[i] | 0;
                            }
                            if (object.tokenId) {
                                if (!Array.isArray(object.tokenId))
                                    throw TypeError(".com.tencent.push.pb.SetTokenReq.tokenId: array expected");
                                message.tokenId = [];
                                for (var i = 0; i < object.tokenId.length; ++i)
                                    message.tokenId[i] = object.tokenId[i] | 0;
                            }
                            if (object.newToken != null)
                                if (typeof object.newToken === "string")
                                    $util.base64.decode(object.newToken, message.newToken = $util.newBuffer($util.base64.length(object.newToken)), 0);
                                else if (object.newToken.length >= 0)
                                    message.newToken = object.newToken;
                            if (object.newVoipToken != null)
                                if (typeof object.newVoipToken === "string")
                                    $util.base64.decode(object.newVoipToken, message.newVoipToken = $util.newBuffer($util.base64.length(object.newVoipToken)), 0);
                                else if (object.newVoipToken.length >= 0)
                                    message.newVoipToken = object.newVoipToken;
                            if (object.voipFlag) {
                                if (!Array.isArray(object.voipFlag))
                                    throw TypeError(".com.tencent.push.pb.SetTokenReq.voipFlag: array expected");
                                message.voipFlag = [];
                                for (var i = 0; i < object.voipFlag.length; ++i)
                                    message.voipFlag[i] = object.voipFlag[i] | 0;
                            }
                            if (object.photoPush != null)
                                message.photoPush = object.photoPush | 0;
                            if (object.scenes != null)
                                message.scenes = object.scenes | 0;
                            if (object.pushMsg != null)
                                message.pushMsg = object.pushMsg | 0;
                            if (object.pushQzone != null)
                                message.pushQzone = object.pushQzone | 0;
                            if (object.pushSound != null)
                                message.pushSound = String(object.pushSound);
                            if (object.emptySound != null)
                                message.emptySound = String(object.emptySound);
                            if (object.videoSound != null)
                                message.videoSound = String(object.videoSound);
                            if (object.enterVersion != null)
                                message.enterVersion = object.enterVersion | 0;
                            if (object.groupProSwitch != null)
                                message.groupProSwitch = object.groupProSwitch >>> 0;
                            if (object.devType != null)
                                message.devType = String(object.devType);
                            if (object.osVersion != null)
                                message.osVersion = String(object.osVersion);
                            if (object.notifySwitch != null)
                                message.notifySwitch = object.notifySwitch | 0;
                            if (object.bindUinNotifySwitch != null)
                                message.bindUinNotifySwitch = object.bindUinNotifySwitch | 0;
                            return message;
                        };
    
                        /**
                         * Creates a plain object from a SetTokenReq message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @static
                         * @param {com.tencent.push.pb.SetTokenReq} message SetTokenReq
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        SetTokenReq.toObject = function toObject(message, options) {
                            if (!options)
                                options = {};
                            var object = {};
                            if (options.arrays || options.defaults) {
                                object.voipToken = [];
                                object.tokenId = [];
                                object.voipFlag = [];
                            }
                            if (options.defaults) {
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, true);
                                    object.uin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.uin = options.longs === String ? "0" : 0;
                                if (options.bytes === String)
                                    object.newToken = "";
                                else {
                                    object.newToken = [];
                                    if (options.bytes !== Array)
                                        object.newToken = $util.newBuffer(object.newToken);
                                }
                                if (options.bytes === String)
                                    object.newVoipToken = "";
                                else {
                                    object.newVoipToken = [];
                                    if (options.bytes !== Array)
                                        object.newVoipToken = $util.newBuffer(object.newVoipToken);
                                }
                                object.photoPush = 0;
                                object.scenes = 0;
                                object.pushMsg = 0;
                                object.pushQzone = 0;
                                object.pushSound = "";
                                object.emptySound = "";
                                object.videoSound = "";
                                object.enterVersion = 0;
                                object.groupProSwitch = 0;
                                object.devType = "";
                                object.osVersion = "";
                                object.notifySwitch = 0;
                                object.bindUinNotifySwitch = 0;
                            }
                            if (message.uin != null && message.hasOwnProperty("uin"))
                                if (typeof message.uin === "number")
                                    object.uin = options.longs === String ? String(message.uin) : message.uin;
                                else
                                    object.uin = options.longs === String ? $util.Long.prototype.toString.call(message.uin) : options.longs === Number ? new $util.LongBits(message.uin.low >>> 0, message.uin.high >>> 0).toNumber(true) : message.uin;
                            if (message.voipToken && message.voipToken.length) {
                                object.voipToken = [];
                                for (var j = 0; j < message.voipToken.length; ++j)
                                    object.voipToken[j] = message.voipToken[j];
                            }
                            if (message.tokenId && message.tokenId.length) {
                                object.tokenId = [];
                                for (var j = 0; j < message.tokenId.length; ++j)
                                    object.tokenId[j] = message.tokenId[j];
                            }
                            if (message.newToken != null && message.hasOwnProperty("newToken"))
                                object.newToken = options.bytes === String ? $util.base64.encode(message.newToken, 0, message.newToken.length) : options.bytes === Array ? Array.prototype.slice.call(message.newToken) : message.newToken;
                            if (message.newVoipToken != null && message.hasOwnProperty("newVoipToken"))
                                object.newVoipToken = options.bytes === String ? $util.base64.encode(message.newVoipToken, 0, message.newVoipToken.length) : options.bytes === Array ? Array.prototype.slice.call(message.newVoipToken) : message.newVoipToken;
                            if (message.voipFlag && message.voipFlag.length) {
                                object.voipFlag = [];
                                for (var j = 0; j < message.voipFlag.length; ++j)
                                    object.voipFlag[j] = message.voipFlag[j];
                            }
                            if (message.photoPush != null && message.hasOwnProperty("photoPush"))
                                object.photoPush = message.photoPush;
                            if (message.scenes != null && message.hasOwnProperty("scenes"))
                                object.scenes = message.scenes;
                            if (message.pushMsg != null && message.hasOwnProperty("pushMsg"))
                                object.pushMsg = message.pushMsg;
                            if (message.pushQzone != null && message.hasOwnProperty("pushQzone"))
                                object.pushQzone = message.pushQzone;
                            if (message.pushSound != null && message.hasOwnProperty("pushSound"))
                                object.pushSound = message.pushSound;
                            if (message.emptySound != null && message.hasOwnProperty("emptySound"))
                                object.emptySound = message.emptySound;
                            if (message.videoSound != null && message.hasOwnProperty("videoSound"))
                                object.videoSound = message.videoSound;
                            if (message.enterVersion != null && message.hasOwnProperty("enterVersion"))
                                object.enterVersion = message.enterVersion;
                            if (message.groupProSwitch != null && message.hasOwnProperty("groupProSwitch"))
                                object.groupProSwitch = message.groupProSwitch;
                            if (message.devType != null && message.hasOwnProperty("devType"))
                                object.devType = message.devType;
                            if (message.osVersion != null && message.hasOwnProperty("osVersion"))
                                object.osVersion = message.osVersion;
                            if (message.notifySwitch != null && message.hasOwnProperty("notifySwitch"))
                                object.notifySwitch = message.notifySwitch;
                            if (message.bindUinNotifySwitch != null && message.hasOwnProperty("bindUinNotifySwitch"))
                                object.bindUinNotifySwitch = message.bindUinNotifySwitch;
                            return object;
                        };
    
                        /**
                         * Converts this SetTokenReq to JSON.
                         * @function toJSON
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        SetTokenReq.prototype.toJSON = function toJSON() {
                            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                        };
    
                        /**
                         * Gets the default type url for SetTokenReq
                         * @function getTypeUrl
                         * @memberof com.tencent.push.pb.SetTokenReq
                         * @static
                         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                         * @returns {string} The default type url
                         */
                        SetTokenReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                            if (typeUrlPrefix === undefined) {
                                typeUrlPrefix = "type.googleapis.com";
                            }
                            return typeUrlPrefix + "/com.tencent.push.pb.SetTokenReq";
                        };
    
                        return SetTokenReq;
                    })();
    
                    pb.ForegroundReq = (function() {
    
                        /**
                         * Properties of a ForegroundReq.
                         * @memberof com.tencent.push.pb
                         * @interface IForegroundReq
                         * @property {number|Long} uin ForegroundReq uin
                         * @property {number|null} [receivedVoipMsgCount] ForegroundReq receivedVoipMsgCount
                         */
    
                        /**
                         * Constructs a new ForegroundReq.
                         * @memberof com.tencent.push.pb
                         * @classdesc Represents a ForegroundReq.
                         * @implements IForegroundReq
                         * @constructor
                         * @param {com.tencent.push.pb.IForegroundReq=} [properties] Properties to set
                         */
                        function ForegroundReq(properties) {
                            if (properties)
                                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null)
                                        this[keys[i]] = properties[keys[i]];
                        }
    
                        /**
                         * ForegroundReq uin.
                         * @member {number|Long} uin
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @instance
                         */
                        ForegroundReq.prototype.uin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;
    
                        /**
                         * ForegroundReq receivedVoipMsgCount.
                         * @member {number} receivedVoipMsgCount
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @instance
                         */
                        ForegroundReq.prototype.receivedVoipMsgCount = 0;
    
                        /**
                         * Creates a new ForegroundReq instance using the specified properties.
                         * @function create
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @static
                         * @param {com.tencent.push.pb.IForegroundReq=} [properties] Properties to set
                         * @returns {com.tencent.push.pb.ForegroundReq} ForegroundReq instance
                         */
                        ForegroundReq.create = function create(properties) {
                            return new ForegroundReq(properties);
                        };
    
                        /**
                         * Encodes the specified ForegroundReq message. Does not implicitly {@link com.tencent.push.pb.ForegroundReq.verify|verify} messages.
                         * @function encode
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @static
                         * @param {com.tencent.push.pb.IForegroundReq} message ForegroundReq message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        ForegroundReq.encode = function encode(message, writer) {
                            if (!writer)
                                writer = $Writer.create();
                            writer.uint32(/* id 170101, wireType 0 =*/1360808).uint64(message.uin);
                            if (message.receivedVoipMsgCount != null && Object.hasOwnProperty.call(message, "receivedVoipMsgCount"))
                                writer.uint32(/* id 170102, wireType 0 =*/1360816).uint32(message.receivedVoipMsgCount);
                            return writer;
                        };
    
                        /**
                         * Encodes the specified ForegroundReq message, length delimited. Does not implicitly {@link com.tencent.push.pb.ForegroundReq.verify|verify} messages.
                         * @function encodeDelimited
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @static
                         * @param {com.tencent.push.pb.IForegroundReq} message ForegroundReq message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        ForegroundReq.encodeDelimited = function encodeDelimited(message, writer) {
                            return this.encode(message, writer).ldelim();
                        };
    
                        /**
                         * Decodes a ForegroundReq message from the specified reader or buffer.
                         * @function decode
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {com.tencent.push.pb.ForegroundReq} ForegroundReq
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        ForegroundReq.decode = function decode(reader, length) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.com.tencent.push.pb.ForegroundReq();
                            while (reader.pos < end) {
                                var tag = reader.uint32();
                                switch (tag >>> 3) {
                                case 170101: {
                                        message.uin = reader.uint64();
                                        break;
                                    }
                                case 170102: {
                                        message.receivedVoipMsgCount = reader.uint32();
                                        break;
                                    }
                                default:
                                    reader.skipType(tag & 7);
                                    break;
                                }
                            }
                            if (!message.hasOwnProperty("uin"))
                                throw $util.ProtocolError("missing required 'uin'", { instance: message });
                            return message;
                        };
    
                        /**
                         * Decodes a ForegroundReq message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {com.tencent.push.pb.ForegroundReq} ForegroundReq
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        ForegroundReq.decodeDelimited = function decodeDelimited(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.uint32());
                        };
    
                        /**
                         * Verifies a ForegroundReq message.
                         * @function verify
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @static
                         * @param {Object.<string,*>} message Plain object to verify
                         * @returns {string|null} `null` if valid, otherwise the reason why it is not
                         */
                        ForegroundReq.verify = function verify(message) {
                            if (typeof message !== "object" || message === null)
                                return "object expected";
                            if (!$util.isInteger(message.uin) && !(message.uin && $util.isInteger(message.uin.low) && $util.isInteger(message.uin.high)))
                                return "uin: integer|Long expected";
                            if (message.receivedVoipMsgCount != null && message.hasOwnProperty("receivedVoipMsgCount"))
                                if (!$util.isInteger(message.receivedVoipMsgCount))
                                    return "receivedVoipMsgCount: integer expected";
                            return null;
                        };
    
                        /**
                         * Creates a ForegroundReq message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {com.tencent.push.pb.ForegroundReq} ForegroundReq
                         */
                        ForegroundReq.fromObject = function fromObject(object) {
                            if (object instanceof $root.com.tencent.push.pb.ForegroundReq)
                                return object;
                            var message = new $root.com.tencent.push.pb.ForegroundReq();
                            if (object.uin != null)
                                if ($util.Long)
                                    (message.uin = $util.Long.fromValue(object.uin)).unsigned = true;
                                else if (typeof object.uin === "string")
                                    message.uin = parseInt(object.uin, 10);
                                else if (typeof object.uin === "number")
                                    message.uin = object.uin;
                                else if (typeof object.uin === "object")
                                    message.uin = new $util.LongBits(object.uin.low >>> 0, object.uin.high >>> 0).toNumber(true);
                            if (object.receivedVoipMsgCount != null)
                                message.receivedVoipMsgCount = object.receivedVoipMsgCount >>> 0;
                            return message;
                        };
    
                        /**
                         * Creates a plain object from a ForegroundReq message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @static
                         * @param {com.tencent.push.pb.ForegroundReq} message ForegroundReq
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        ForegroundReq.toObject = function toObject(message, options) {
                            if (!options)
                                options = {};
                            var object = {};
                            if (options.defaults) {
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, true);
                                    object.uin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.uin = options.longs === String ? "0" : 0;
                                object.receivedVoipMsgCount = 0;
                            }
                            if (message.uin != null && message.hasOwnProperty("uin"))
                                if (typeof message.uin === "number")
                                    object.uin = options.longs === String ? String(message.uin) : message.uin;
                                else
                                    object.uin = options.longs === String ? $util.Long.prototype.toString.call(message.uin) : options.longs === Number ? new $util.LongBits(message.uin.low >>> 0, message.uin.high >>> 0).toNumber(true) : message.uin;
                            if (message.receivedVoipMsgCount != null && message.hasOwnProperty("receivedVoipMsgCount"))
                                object.receivedVoipMsgCount = message.receivedVoipMsgCount;
                            return object;
                        };
    
                        /**
                         * Converts this ForegroundReq to JSON.
                         * @function toJSON
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        ForegroundReq.prototype.toJSON = function toJSON() {
                            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                        };
    
                        /**
                         * Gets the default type url for ForegroundReq
                         * @function getTypeUrl
                         * @memberof com.tencent.push.pb.ForegroundReq
                         * @static
                         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                         * @returns {string} The default type url
                         */
                        ForegroundReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                            if (typeUrlPrefix === undefined) {
                                typeUrlPrefix = "type.googleapis.com";
                            }
                            return typeUrlPrefix + "/com.tencent.push.pb.ForegroundReq";
                        };
    
                        return ForegroundReq;
                    })();
    
                    pb.BackgroundReq = (function() {
    
                        /**
                         * Properties of a BackgroundReq.
                         * @memberof com.tencent.push.pb
                         * @interface IBackgroundReq
                         * @property {number|Long} uin BackgroundReq uin
                         * @property {number|Long|null} [c2cUnreadMsgCount] BackgroundReq c2cUnreadMsgCount
                         * @property {number|Long|null} [grpUnread] BackgroundReq grpUnread
                         * @property {number|Long|null} [disUnread] BackgroundReq disUnread
                         * @property {Array.<number>|null} [disSessionList] BackgroundReq disSessionList
                         * @property {Array.<com.tencent.push.pb.IBindUinUnreadItem>|null} [bindUinUnreadItemList] BackgroundReq bindUinUnreadItemList
                         * @property {Array.<com.tencent.push.pb.ISpecialMessageUnRead>|null} [specialMessageUnreadList] BackgroundReq specialMessageUnreadList
                         * @property {number|null} [videoFlag] BackgroundReq videoFlag
                         * @property {number|null} [verifyUnread] BackgroundReq verifyUnread
                         * @property {number|null} [recommendUnread] BackgroundReq recommendUnread
                         * @property {number|null} [contactsUnread] BackgroundReq contactsUnread
                         * @property {Array.<com.tencent.push.pb.IPublicAccountFolderInfo>|null} [publicAccountFolderInfoList] BackgroundReq publicAccountFolderInfoList
                         * @property {number|null} [documentUnread] BackgroundReq documentUnread
                         * @property {number|null} [publicAccountSwitch] BackgroundReq publicAccountSwitch
                         * @property {number|null} [notifySwitch] BackgroundReq notifySwitch
                         * @property {Array.<com.tencent.push.pb.ICustomUnreadInfo>|null} [customUnreadList] BackgroundReq customUnreadList
                         * @property {number|null} [bindUinNotifySwitch] BackgroundReq bindUinNotifySwitch
                         * @property {number|null} [bindUinUnreadStatus] BackgroundReq bindUinUnreadStatus
                         * @property {number|null} [groupProUnread] BackgroundReq groupProUnread
                         * @property {number|null} [groupProSwitch] BackgroundReq groupProSwitch
                         * @property {number|Long|null} [groupProNotifyBoxUnread] BackgroundReq groupProNotifyBoxUnread
                         * @property {number|Long|null} [groupProSubscribedUnread] BackgroundReq groupProSubscribedUnread
                         * @property {number|Long|null} [groupGuildUnread] BackgroundReq groupGuildUnread
                         */
    
                        /**
                         * Constructs a new BackgroundReq.
                         * @memberof com.tencent.push.pb
                         * @classdesc Represents a BackgroundReq.
                         * @implements IBackgroundReq
                         * @constructor
                         * @param {com.tencent.push.pb.IBackgroundReq=} [properties] Properties to set
                         */
                        function BackgroundReq(properties) {
                            this.disSessionList = [];
                            this.bindUinUnreadItemList = [];
                            this.specialMessageUnreadList = [];
                            this.publicAccountFolderInfoList = [];
                            this.customUnreadList = [];
                            if (properties)
                                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null)
                                        this[keys[i]] = properties[keys[i]];
                        }
    
                        /**
                         * BackgroundReq uin.
                         * @member {number|Long} uin
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.uin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;
    
                        /**
                         * BackgroundReq c2cUnreadMsgCount.
                         * @member {number|Long} c2cUnreadMsgCount
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.c2cUnreadMsgCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * BackgroundReq grpUnread.
                         * @member {number|Long} grpUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.grpUnread = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * BackgroundReq disUnread.
                         * @member {number|Long} disUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.disUnread = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * BackgroundReq disSessionList.
                         * @member {Array.<number>} disSessionList
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.disSessionList = $util.emptyArray;
    
                        /**
                         * BackgroundReq bindUinUnreadItemList.
                         * @member {Array.<com.tencent.push.pb.IBindUinUnreadItem>} bindUinUnreadItemList
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.bindUinUnreadItemList = $util.emptyArray;
    
                        /**
                         * BackgroundReq specialMessageUnreadList.
                         * @member {Array.<com.tencent.push.pb.ISpecialMessageUnRead>} specialMessageUnreadList
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.specialMessageUnreadList = $util.emptyArray;
    
                        /**
                         * BackgroundReq videoFlag.
                         * @member {number} videoFlag
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.videoFlag = 0;
    
                        /**
                         * BackgroundReq verifyUnread.
                         * @member {number} verifyUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.verifyUnread = 0;
    
                        /**
                         * BackgroundReq recommendUnread.
                         * @member {number} recommendUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.recommendUnread = 0;
    
                        /**
                         * BackgroundReq contactsUnread.
                         * @member {number} contactsUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.contactsUnread = 0;
    
                        /**
                         * BackgroundReq publicAccountFolderInfoList.
                         * @member {Array.<com.tencent.push.pb.IPublicAccountFolderInfo>} publicAccountFolderInfoList
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.publicAccountFolderInfoList = $util.emptyArray;
    
                        /**
                         * BackgroundReq documentUnread.
                         * @member {number} documentUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.documentUnread = 0;
    
                        /**
                         * BackgroundReq publicAccountSwitch.
                         * @member {number} publicAccountSwitch
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.publicAccountSwitch = 0;
    
                        /**
                         * BackgroundReq notifySwitch.
                         * @member {number} notifySwitch
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.notifySwitch = 0;
    
                        /**
                         * BackgroundReq customUnreadList.
                         * @member {Array.<com.tencent.push.pb.ICustomUnreadInfo>} customUnreadList
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.customUnreadList = $util.emptyArray;
    
                        /**
                         * BackgroundReq bindUinNotifySwitch.
                         * @member {number} bindUinNotifySwitch
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.bindUinNotifySwitch = 0;
    
                        /**
                         * BackgroundReq bindUinUnreadStatus.
                         * @member {number} bindUinUnreadStatus
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.bindUinUnreadStatus = 0;
    
                        /**
                         * BackgroundReq groupProUnread.
                         * @member {number} groupProUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.groupProUnread = 0;
    
                        /**
                         * BackgroundReq groupProSwitch.
                         * @member {number} groupProSwitch
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.groupProSwitch = 0;
    
                        /**
                         * BackgroundReq groupProNotifyBoxUnread.
                         * @member {number|Long} groupProNotifyBoxUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.groupProNotifyBoxUnread = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * BackgroundReq groupProSubscribedUnread.
                         * @member {number|Long} groupProSubscribedUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.groupProSubscribedUnread = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * BackgroundReq groupGuildUnread.
                         * @member {number|Long} groupGuildUnread
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         */
                        BackgroundReq.prototype.groupGuildUnread = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * Creates a new BackgroundReq instance using the specified properties.
                         * @function create
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @static
                         * @param {com.tencent.push.pb.IBackgroundReq=} [properties] Properties to set
                         * @returns {com.tencent.push.pb.BackgroundReq} BackgroundReq instance
                         */
                        BackgroundReq.create = function create(properties) {
                            return new BackgroundReq(properties);
                        };
    
                        /**
                         * Encodes the specified BackgroundReq message. Does not implicitly {@link com.tencent.push.pb.BackgroundReq.verify|verify} messages.
                         * @function encode
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @static
                         * @param {com.tencent.push.pb.IBackgroundReq} message BackgroundReq message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        BackgroundReq.encode = function encode(message, writer) {
                            if (!writer)
                                writer = $Writer.create();
                            writer.uint32(/* id 170201, wireType 0 =*/1361608).uint64(message.uin);
                            if (message.c2cUnreadMsgCount != null && Object.hasOwnProperty.call(message, "c2cUnreadMsgCount"))
                                writer.uint32(/* id 170202, wireType 0 =*/1361616).int64(message.c2cUnreadMsgCount);
                            if (message.grpUnread != null && Object.hasOwnProperty.call(message, "grpUnread"))
                                writer.uint32(/* id 170203, wireType 0 =*/1361624).int64(message.grpUnread);
                            if (message.disUnread != null && Object.hasOwnProperty.call(message, "disUnread"))
                                writer.uint32(/* id 170204, wireType 0 =*/1361632).int64(message.disUnread);
                            if (message.disSessionList != null && message.disSessionList.length)
                                for (var i = 0; i < message.disSessionList.length; ++i)
                                    writer.uint32(/* id 170205, wireType 0 =*/1361640).uint32(message.disSessionList[i]);
                            if (message.bindUinUnreadItemList != null && message.bindUinUnreadItemList.length)
                                for (var i = 0; i < message.bindUinUnreadItemList.length; ++i)
                                    $root.com.tencent.push.pb.BindUinUnreadItem.encode(message.bindUinUnreadItemList[i], writer.uint32(/* id 170206, wireType 2 =*/1361650).fork()).ldelim();
                            if (message.specialMessageUnreadList != null && message.specialMessageUnreadList.length)
                                for (var i = 0; i < message.specialMessageUnreadList.length; ++i)
                                    $root.com.tencent.push.pb.SpecialMessageUnRead.encode(message.specialMessageUnreadList[i], writer.uint32(/* id 170207, wireType 2 =*/1361658).fork()).ldelim();
                            if (message.videoFlag != null && Object.hasOwnProperty.call(message, "videoFlag"))
                                writer.uint32(/* id 170208, wireType 0 =*/1361664).uint32(message.videoFlag);
                            if (message.verifyUnread != null && Object.hasOwnProperty.call(message, "verifyUnread"))
                                writer.uint32(/* id 170209, wireType 0 =*/1361672).uint32(message.verifyUnread);
                            if (message.recommendUnread != null && Object.hasOwnProperty.call(message, "recommendUnread"))
                                writer.uint32(/* id 170210, wireType 0 =*/1361680).uint32(message.recommendUnread);
                            if (message.contactsUnread != null && Object.hasOwnProperty.call(message, "contactsUnread"))
                                writer.uint32(/* id 170211, wireType 0 =*/1361688).uint32(message.contactsUnread);
                            if (message.publicAccountFolderInfoList != null && message.publicAccountFolderInfoList.length)
                                for (var i = 0; i < message.publicAccountFolderInfoList.length; ++i)
                                    $root.com.tencent.push.pb.PublicAccountFolderInfo.encode(message.publicAccountFolderInfoList[i], writer.uint32(/* id 170212, wireType 2 =*/1361698).fork()).ldelim();
                            if (message.documentUnread != null && Object.hasOwnProperty.call(message, "documentUnread"))
                                writer.uint32(/* id 170213, wireType 0 =*/1361704).uint32(message.documentUnread);
                            if (message.publicAccountSwitch != null && Object.hasOwnProperty.call(message, "publicAccountSwitch"))
                                writer.uint32(/* id 170214, wireType 0 =*/1361712).uint32(message.publicAccountSwitch);
                            if (message.notifySwitch != null && Object.hasOwnProperty.call(message, "notifySwitch"))
                                writer.uint32(/* id 170215, wireType 0 =*/1361720).uint32(message.notifySwitch);
                            if (message.customUnreadList != null && message.customUnreadList.length)
                                for (var i = 0; i < message.customUnreadList.length; ++i)
                                    $root.com.tencent.push.pb.CustomUnreadInfo.encode(message.customUnreadList[i], writer.uint32(/* id 170216, wireType 2 =*/1361730).fork()).ldelim();
                            if (message.bindUinNotifySwitch != null && Object.hasOwnProperty.call(message, "bindUinNotifySwitch"))
                                writer.uint32(/* id 170217, wireType 0 =*/1361736).uint32(message.bindUinNotifySwitch);
                            if (message.bindUinUnreadStatus != null && Object.hasOwnProperty.call(message, "bindUinUnreadStatus"))
                                writer.uint32(/* id 170218, wireType 0 =*/1361744).uint32(message.bindUinUnreadStatus);
                            if (message.groupProUnread != null && Object.hasOwnProperty.call(message, "groupProUnread"))
                                writer.uint32(/* id 170219, wireType 0 =*/1361752).uint32(message.groupProUnread);
                            if (message.groupProSwitch != null && Object.hasOwnProperty.call(message, "groupProSwitch"))
                                writer.uint32(/* id 170220, wireType 0 =*/1361760).uint32(message.groupProSwitch);
                            if (message.groupProNotifyBoxUnread != null && Object.hasOwnProperty.call(message, "groupProNotifyBoxUnread"))
                                writer.uint32(/* id 170221, wireType 0 =*/1361768).int64(message.groupProNotifyBoxUnread);
                            if (message.groupProSubscribedUnread != null && Object.hasOwnProperty.call(message, "groupProSubscribedUnread"))
                                writer.uint32(/* id 170222, wireType 0 =*/1361776).int64(message.groupProSubscribedUnread);
                            if (message.groupGuildUnread != null && Object.hasOwnProperty.call(message, "groupGuildUnread"))
                                writer.uint32(/* id 170223, wireType 0 =*/1361784).int64(message.groupGuildUnread);
                            return writer;
                        };
    
                        /**
                         * Encodes the specified BackgroundReq message, length delimited. Does not implicitly {@link com.tencent.push.pb.BackgroundReq.verify|verify} messages.
                         * @function encodeDelimited
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @static
                         * @param {com.tencent.push.pb.IBackgroundReq} message BackgroundReq message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        BackgroundReq.encodeDelimited = function encodeDelimited(message, writer) {
                            return this.encode(message, writer).ldelim();
                        };
    
                        /**
                         * Decodes a BackgroundReq message from the specified reader or buffer.
                         * @function decode
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {com.tencent.push.pb.BackgroundReq} BackgroundReq
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        BackgroundReq.decode = function decode(reader, length) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.com.tencent.push.pb.BackgroundReq();
                            while (reader.pos < end) {
                                var tag = reader.uint32();
                                switch (tag >>> 3) {
                                case 170201: {
                                        message.uin = reader.uint64();
                                        break;
                                    }
                                case 170202: {
                                        message.c2cUnreadMsgCount = reader.int64();
                                        break;
                                    }
                                case 170203: {
                                        message.grpUnread = reader.int64();
                                        break;
                                    }
                                case 170204: {
                                        message.disUnread = reader.int64();
                                        break;
                                    }
                                case 170205: {
                                        if (!(message.disSessionList && message.disSessionList.length))
                                            message.disSessionList = [];
                                        if ((tag & 7) === 2) {
                                            var end2 = reader.uint32() + reader.pos;
                                            while (reader.pos < end2)
                                                message.disSessionList.push(reader.uint32());
                                        } else
                                            message.disSessionList.push(reader.uint32());
                                        break;
                                    }
                                case 170206: {
                                        if (!(message.bindUinUnreadItemList && message.bindUinUnreadItemList.length))
                                            message.bindUinUnreadItemList = [];
                                        message.bindUinUnreadItemList.push($root.com.tencent.push.pb.BindUinUnreadItem.decode(reader, reader.uint32()));
                                        break;
                                    }
                                case 170207: {
                                        if (!(message.specialMessageUnreadList && message.specialMessageUnreadList.length))
                                            message.specialMessageUnreadList = [];
                                        message.specialMessageUnreadList.push($root.com.tencent.push.pb.SpecialMessageUnRead.decode(reader, reader.uint32()));
                                        break;
                                    }
                                case 170208: {
                                        message.videoFlag = reader.uint32();
                                        break;
                                    }
                                case 170209: {
                                        message.verifyUnread = reader.uint32();
                                        break;
                                    }
                                case 170210: {
                                        message.recommendUnread = reader.uint32();
                                        break;
                                    }
                                case 170211: {
                                        message.contactsUnread = reader.uint32();
                                        break;
                                    }
                                case 170212: {
                                        if (!(message.publicAccountFolderInfoList && message.publicAccountFolderInfoList.length))
                                            message.publicAccountFolderInfoList = [];
                                        message.publicAccountFolderInfoList.push($root.com.tencent.push.pb.PublicAccountFolderInfo.decode(reader, reader.uint32()));
                                        break;
                                    }
                                case 170213: {
                                        message.documentUnread = reader.uint32();
                                        break;
                                    }
                                case 170214: {
                                        message.publicAccountSwitch = reader.uint32();
                                        break;
                                    }
                                case 170215: {
                                        message.notifySwitch = reader.uint32();
                                        break;
                                    }
                                case 170216: {
                                        if (!(message.customUnreadList && message.customUnreadList.length))
                                            message.customUnreadList = [];
                                        message.customUnreadList.push($root.com.tencent.push.pb.CustomUnreadInfo.decode(reader, reader.uint32()));
                                        break;
                                    }
                                case 170217: {
                                        message.bindUinNotifySwitch = reader.uint32();
                                        break;
                                    }
                                case 170218: {
                                        message.bindUinUnreadStatus = reader.uint32();
                                        break;
                                    }
                                case 170219: {
                                        message.groupProUnread = reader.uint32();
                                        break;
                                    }
                                case 170220: {
                                        message.groupProSwitch = reader.uint32();
                                        break;
                                    }
                                case 170221: {
                                        message.groupProNotifyBoxUnread = reader.int64();
                                        break;
                                    }
                                case 170222: {
                                        message.groupProSubscribedUnread = reader.int64();
                                        break;
                                    }
                                case 170223: {
                                        message.groupGuildUnread = reader.int64();
                                        break;
                                    }
                                default:
                                    reader.skipType(tag & 7);
                                    break;
                                }
                            }
                            if (!message.hasOwnProperty("uin"))
                                throw $util.ProtocolError("missing required 'uin'", { instance: message });
                            return message;
                        };
    
                        /**
                         * Decodes a BackgroundReq message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {com.tencent.push.pb.BackgroundReq} BackgroundReq
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        BackgroundReq.decodeDelimited = function decodeDelimited(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.uint32());
                        };
    
                        /**
                         * Verifies a BackgroundReq message.
                         * @function verify
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @static
                         * @param {Object.<string,*>} message Plain object to verify
                         * @returns {string|null} `null` if valid, otherwise the reason why it is not
                         */
                        BackgroundReq.verify = function verify(message) {
                            if (typeof message !== "object" || message === null)
                                return "object expected";
                            if (!$util.isInteger(message.uin) && !(message.uin && $util.isInteger(message.uin.low) && $util.isInteger(message.uin.high)))
                                return "uin: integer|Long expected";
                            if (message.c2cUnreadMsgCount != null && message.hasOwnProperty("c2cUnreadMsgCount"))
                                if (!$util.isInteger(message.c2cUnreadMsgCount) && !(message.c2cUnreadMsgCount && $util.isInteger(message.c2cUnreadMsgCount.low) && $util.isInteger(message.c2cUnreadMsgCount.high)))
                                    return "c2cUnreadMsgCount: integer|Long expected";
                            if (message.grpUnread != null && message.hasOwnProperty("grpUnread"))
                                if (!$util.isInteger(message.grpUnread) && !(message.grpUnread && $util.isInteger(message.grpUnread.low) && $util.isInteger(message.grpUnread.high)))
                                    return "grpUnread: integer|Long expected";
                            if (message.disUnread != null && message.hasOwnProperty("disUnread"))
                                if (!$util.isInteger(message.disUnread) && !(message.disUnread && $util.isInteger(message.disUnread.low) && $util.isInteger(message.disUnread.high)))
                                    return "disUnread: integer|Long expected";
                            if (message.disSessionList != null && message.hasOwnProperty("disSessionList")) {
                                if (!Array.isArray(message.disSessionList))
                                    return "disSessionList: array expected";
                                for (var i = 0; i < message.disSessionList.length; ++i)
                                    if (!$util.isInteger(message.disSessionList[i]))
                                        return "disSessionList: integer[] expected";
                            }
                            if (message.bindUinUnreadItemList != null && message.hasOwnProperty("bindUinUnreadItemList")) {
                                if (!Array.isArray(message.bindUinUnreadItemList))
                                    return "bindUinUnreadItemList: array expected";
                                for (var i = 0; i < message.bindUinUnreadItemList.length; ++i) {
                                    var error = $root.com.tencent.push.pb.BindUinUnreadItem.verify(message.bindUinUnreadItemList[i]);
                                    if (error)
                                        return "bindUinUnreadItemList." + error;
                                }
                            }
                            if (message.specialMessageUnreadList != null && message.hasOwnProperty("specialMessageUnreadList")) {
                                if (!Array.isArray(message.specialMessageUnreadList))
                                    return "specialMessageUnreadList: array expected";
                                for (var i = 0; i < message.specialMessageUnreadList.length; ++i) {
                                    var error = $root.com.tencent.push.pb.SpecialMessageUnRead.verify(message.specialMessageUnreadList[i]);
                                    if (error)
                                        return "specialMessageUnreadList." + error;
                                }
                            }
                            if (message.videoFlag != null && message.hasOwnProperty("videoFlag"))
                                if (!$util.isInteger(message.videoFlag))
                                    return "videoFlag: integer expected";
                            if (message.verifyUnread != null && message.hasOwnProperty("verifyUnread"))
                                if (!$util.isInteger(message.verifyUnread))
                                    return "verifyUnread: integer expected";
                            if (message.recommendUnread != null && message.hasOwnProperty("recommendUnread"))
                                if (!$util.isInteger(message.recommendUnread))
                                    return "recommendUnread: integer expected";
                            if (message.contactsUnread != null && message.hasOwnProperty("contactsUnread"))
                                if (!$util.isInteger(message.contactsUnread))
                                    return "contactsUnread: integer expected";
                            if (message.publicAccountFolderInfoList != null && message.hasOwnProperty("publicAccountFolderInfoList")) {
                                if (!Array.isArray(message.publicAccountFolderInfoList))
                                    return "publicAccountFolderInfoList: array expected";
                                for (var i = 0; i < message.publicAccountFolderInfoList.length; ++i) {
                                    var error = $root.com.tencent.push.pb.PublicAccountFolderInfo.verify(message.publicAccountFolderInfoList[i]);
                                    if (error)
                                        return "publicAccountFolderInfoList." + error;
                                }
                            }
                            if (message.documentUnread != null && message.hasOwnProperty("documentUnread"))
                                if (!$util.isInteger(message.documentUnread))
                                    return "documentUnread: integer expected";
                            if (message.publicAccountSwitch != null && message.hasOwnProperty("publicAccountSwitch"))
                                if (!$util.isInteger(message.publicAccountSwitch))
                                    return "publicAccountSwitch: integer expected";
                            if (message.notifySwitch != null && message.hasOwnProperty("notifySwitch"))
                                if (!$util.isInteger(message.notifySwitch))
                                    return "notifySwitch: integer expected";
                            if (message.customUnreadList != null && message.hasOwnProperty("customUnreadList")) {
                                if (!Array.isArray(message.customUnreadList))
                                    return "customUnreadList: array expected";
                                for (var i = 0; i < message.customUnreadList.length; ++i) {
                                    var error = $root.com.tencent.push.pb.CustomUnreadInfo.verify(message.customUnreadList[i]);
                                    if (error)
                                        return "customUnreadList." + error;
                                }
                            }
                            if (message.bindUinNotifySwitch != null && message.hasOwnProperty("bindUinNotifySwitch"))
                                if (!$util.isInteger(message.bindUinNotifySwitch))
                                    return "bindUinNotifySwitch: integer expected";
                            if (message.bindUinUnreadStatus != null && message.hasOwnProperty("bindUinUnreadStatus"))
                                if (!$util.isInteger(message.bindUinUnreadStatus))
                                    return "bindUinUnreadStatus: integer expected";
                            if (message.groupProUnread != null && message.hasOwnProperty("groupProUnread"))
                                if (!$util.isInteger(message.groupProUnread))
                                    return "groupProUnread: integer expected";
                            if (message.groupProSwitch != null && message.hasOwnProperty("groupProSwitch"))
                                if (!$util.isInteger(message.groupProSwitch))
                                    return "groupProSwitch: integer expected";
                            if (message.groupProNotifyBoxUnread != null && message.hasOwnProperty("groupProNotifyBoxUnread"))
                                if (!$util.isInteger(message.groupProNotifyBoxUnread) && !(message.groupProNotifyBoxUnread && $util.isInteger(message.groupProNotifyBoxUnread.low) && $util.isInteger(message.groupProNotifyBoxUnread.high)))
                                    return "groupProNotifyBoxUnread: integer|Long expected";
                            if (message.groupProSubscribedUnread != null && message.hasOwnProperty("groupProSubscribedUnread"))
                                if (!$util.isInteger(message.groupProSubscribedUnread) && !(message.groupProSubscribedUnread && $util.isInteger(message.groupProSubscribedUnread.low) && $util.isInteger(message.groupProSubscribedUnread.high)))
                                    return "groupProSubscribedUnread: integer|Long expected";
                            if (message.groupGuildUnread != null && message.hasOwnProperty("groupGuildUnread"))
                                if (!$util.isInteger(message.groupGuildUnread) && !(message.groupGuildUnread && $util.isInteger(message.groupGuildUnread.low) && $util.isInteger(message.groupGuildUnread.high)))
                                    return "groupGuildUnread: integer|Long expected";
                            return null;
                        };
    
                        /**
                         * Creates a BackgroundReq message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {com.tencent.push.pb.BackgroundReq} BackgroundReq
                         */
                        BackgroundReq.fromObject = function fromObject(object) {
                            if (object instanceof $root.com.tencent.push.pb.BackgroundReq)
                                return object;
                            var message = new $root.com.tencent.push.pb.BackgroundReq();
                            if (object.uin != null)
                                if ($util.Long)
                                    (message.uin = $util.Long.fromValue(object.uin)).unsigned = true;
                                else if (typeof object.uin === "string")
                                    message.uin = parseInt(object.uin, 10);
                                else if (typeof object.uin === "number")
                                    message.uin = object.uin;
                                else if (typeof object.uin === "object")
                                    message.uin = new $util.LongBits(object.uin.low >>> 0, object.uin.high >>> 0).toNumber(true);
                            if (object.c2cUnreadMsgCount != null)
                                if ($util.Long)
                                    (message.c2cUnreadMsgCount = $util.Long.fromValue(object.c2cUnreadMsgCount)).unsigned = false;
                                else if (typeof object.c2cUnreadMsgCount === "string")
                                    message.c2cUnreadMsgCount = parseInt(object.c2cUnreadMsgCount, 10);
                                else if (typeof object.c2cUnreadMsgCount === "number")
                                    message.c2cUnreadMsgCount = object.c2cUnreadMsgCount;
                                else if (typeof object.c2cUnreadMsgCount === "object")
                                    message.c2cUnreadMsgCount = new $util.LongBits(object.c2cUnreadMsgCount.low >>> 0, object.c2cUnreadMsgCount.high >>> 0).toNumber();
                            if (object.grpUnread != null)
                                if ($util.Long)
                                    (message.grpUnread = $util.Long.fromValue(object.grpUnread)).unsigned = false;
                                else if (typeof object.grpUnread === "string")
                                    message.grpUnread = parseInt(object.grpUnread, 10);
                                else if (typeof object.grpUnread === "number")
                                    message.grpUnread = object.grpUnread;
                                else if (typeof object.grpUnread === "object")
                                    message.grpUnread = new $util.LongBits(object.grpUnread.low >>> 0, object.grpUnread.high >>> 0).toNumber();
                            if (object.disUnread != null)
                                if ($util.Long)
                                    (message.disUnread = $util.Long.fromValue(object.disUnread)).unsigned = false;
                                else if (typeof object.disUnread === "string")
                                    message.disUnread = parseInt(object.disUnread, 10);
                                else if (typeof object.disUnread === "number")
                                    message.disUnread = object.disUnread;
                                else if (typeof object.disUnread === "object")
                                    message.disUnread = new $util.LongBits(object.disUnread.low >>> 0, object.disUnread.high >>> 0).toNumber();
                            if (object.disSessionList) {
                                if (!Array.isArray(object.disSessionList))
                                    throw TypeError(".com.tencent.push.pb.BackgroundReq.disSessionList: array expected");
                                message.disSessionList = [];
                                for (var i = 0; i < object.disSessionList.length; ++i)
                                    message.disSessionList[i] = object.disSessionList[i] >>> 0;
                            }
                            if (object.bindUinUnreadItemList) {
                                if (!Array.isArray(object.bindUinUnreadItemList))
                                    throw TypeError(".com.tencent.push.pb.BackgroundReq.bindUinUnreadItemList: array expected");
                                message.bindUinUnreadItemList = [];
                                for (var i = 0; i < object.bindUinUnreadItemList.length; ++i) {
                                    if (typeof object.bindUinUnreadItemList[i] !== "object")
                                        throw TypeError(".com.tencent.push.pb.BackgroundReq.bindUinUnreadItemList: object expected");
                                    message.bindUinUnreadItemList[i] = $root.com.tencent.push.pb.BindUinUnreadItem.fromObject(object.bindUinUnreadItemList[i]);
                                }
                            }
                            if (object.specialMessageUnreadList) {
                                if (!Array.isArray(object.specialMessageUnreadList))
                                    throw TypeError(".com.tencent.push.pb.BackgroundReq.specialMessageUnreadList: array expected");
                                message.specialMessageUnreadList = [];
                                for (var i = 0; i < object.specialMessageUnreadList.length; ++i) {
                                    if (typeof object.specialMessageUnreadList[i] !== "object")
                                        throw TypeError(".com.tencent.push.pb.BackgroundReq.specialMessageUnreadList: object expected");
                                    message.specialMessageUnreadList[i] = $root.com.tencent.push.pb.SpecialMessageUnRead.fromObject(object.specialMessageUnreadList[i]);
                                }
                            }
                            if (object.videoFlag != null)
                                message.videoFlag = object.videoFlag >>> 0;
                            if (object.verifyUnread != null)
                                message.verifyUnread = object.verifyUnread >>> 0;
                            if (object.recommendUnread != null)
                                message.recommendUnread = object.recommendUnread >>> 0;
                            if (object.contactsUnread != null)
                                message.contactsUnread = object.contactsUnread >>> 0;
                            if (object.publicAccountFolderInfoList) {
                                if (!Array.isArray(object.publicAccountFolderInfoList))
                                    throw TypeError(".com.tencent.push.pb.BackgroundReq.publicAccountFolderInfoList: array expected");
                                message.publicAccountFolderInfoList = [];
                                for (var i = 0; i < object.publicAccountFolderInfoList.length; ++i) {
                                    if (typeof object.publicAccountFolderInfoList[i] !== "object")
                                        throw TypeError(".com.tencent.push.pb.BackgroundReq.publicAccountFolderInfoList: object expected");
                                    message.publicAccountFolderInfoList[i] = $root.com.tencent.push.pb.PublicAccountFolderInfo.fromObject(object.publicAccountFolderInfoList[i]);
                                }
                            }
                            if (object.documentUnread != null)
                                message.documentUnread = object.documentUnread >>> 0;
                            if (object.publicAccountSwitch != null)
                                message.publicAccountSwitch = object.publicAccountSwitch >>> 0;
                            if (object.notifySwitch != null)
                                message.notifySwitch = object.notifySwitch >>> 0;
                            if (object.customUnreadList) {
                                if (!Array.isArray(object.customUnreadList))
                                    throw TypeError(".com.tencent.push.pb.BackgroundReq.customUnreadList: array expected");
                                message.customUnreadList = [];
                                for (var i = 0; i < object.customUnreadList.length; ++i) {
                                    if (typeof object.customUnreadList[i] !== "object")
                                        throw TypeError(".com.tencent.push.pb.BackgroundReq.customUnreadList: object expected");
                                    message.customUnreadList[i] = $root.com.tencent.push.pb.CustomUnreadInfo.fromObject(object.customUnreadList[i]);
                                }
                            }
                            if (object.bindUinNotifySwitch != null)
                                message.bindUinNotifySwitch = object.bindUinNotifySwitch >>> 0;
                            if (object.bindUinUnreadStatus != null)
                                message.bindUinUnreadStatus = object.bindUinUnreadStatus >>> 0;
                            if (object.groupProUnread != null)
                                message.groupProUnread = object.groupProUnread >>> 0;
                            if (object.groupProSwitch != null)
                                message.groupProSwitch = object.groupProSwitch >>> 0;
                            if (object.groupProNotifyBoxUnread != null)
                                if ($util.Long)
                                    (message.groupProNotifyBoxUnread = $util.Long.fromValue(object.groupProNotifyBoxUnread)).unsigned = false;
                                else if (typeof object.groupProNotifyBoxUnread === "string")
                                    message.groupProNotifyBoxUnread = parseInt(object.groupProNotifyBoxUnread, 10);
                                else if (typeof object.groupProNotifyBoxUnread === "number")
                                    message.groupProNotifyBoxUnread = object.groupProNotifyBoxUnread;
                                else if (typeof object.groupProNotifyBoxUnread === "object")
                                    message.groupProNotifyBoxUnread = new $util.LongBits(object.groupProNotifyBoxUnread.low >>> 0, object.groupProNotifyBoxUnread.high >>> 0).toNumber();
                            if (object.groupProSubscribedUnread != null)
                                if ($util.Long)
                                    (message.groupProSubscribedUnread = $util.Long.fromValue(object.groupProSubscribedUnread)).unsigned = false;
                                else if (typeof object.groupProSubscribedUnread === "string")
                                    message.groupProSubscribedUnread = parseInt(object.groupProSubscribedUnread, 10);
                                else if (typeof object.groupProSubscribedUnread === "number")
                                    message.groupProSubscribedUnread = object.groupProSubscribedUnread;
                                else if (typeof object.groupProSubscribedUnread === "object")
                                    message.groupProSubscribedUnread = new $util.LongBits(object.groupProSubscribedUnread.low >>> 0, object.groupProSubscribedUnread.high >>> 0).toNumber();
                            if (object.groupGuildUnread != null)
                                if ($util.Long)
                                    (message.groupGuildUnread = $util.Long.fromValue(object.groupGuildUnread)).unsigned = false;
                                else if (typeof object.groupGuildUnread === "string")
                                    message.groupGuildUnread = parseInt(object.groupGuildUnread, 10);
                                else if (typeof object.groupGuildUnread === "number")
                                    message.groupGuildUnread = object.groupGuildUnread;
                                else if (typeof object.groupGuildUnread === "object")
                                    message.groupGuildUnread = new $util.LongBits(object.groupGuildUnread.low >>> 0, object.groupGuildUnread.high >>> 0).toNumber();
                            return message;
                        };
    
                        /**
                         * Creates a plain object from a BackgroundReq message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @static
                         * @param {com.tencent.push.pb.BackgroundReq} message BackgroundReq
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        BackgroundReq.toObject = function toObject(message, options) {
                            if (!options)
                                options = {};
                            var object = {};
                            if (options.arrays || options.defaults) {
                                object.disSessionList = [];
                                object.bindUinUnreadItemList = [];
                                object.specialMessageUnreadList = [];
                                object.publicAccountFolderInfoList = [];
                                object.customUnreadList = [];
                            }
                            if (options.defaults) {
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, true);
                                    object.uin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.uin = options.longs === String ? "0" : 0;
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.c2cUnreadMsgCount = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.c2cUnreadMsgCount = options.longs === String ? "0" : 0;
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.grpUnread = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.grpUnread = options.longs === String ? "0" : 0;
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.disUnread = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.disUnread = options.longs === String ? "0" : 0;
                                object.videoFlag = 0;
                                object.verifyUnread = 0;
                                object.recommendUnread = 0;
                                object.contactsUnread = 0;
                                object.documentUnread = 0;
                                object.publicAccountSwitch = 0;
                                object.notifySwitch = 0;
                                object.bindUinNotifySwitch = 0;
                                object.bindUinUnreadStatus = 0;
                                object.groupProUnread = 0;
                                object.groupProSwitch = 0;
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.groupProNotifyBoxUnread = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.groupProNotifyBoxUnread = options.longs === String ? "0" : 0;
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.groupProSubscribedUnread = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.groupProSubscribedUnread = options.longs === String ? "0" : 0;
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.groupGuildUnread = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.groupGuildUnread = options.longs === String ? "0" : 0;
                            }
                            if (message.uin != null && message.hasOwnProperty("uin"))
                                if (typeof message.uin === "number")
                                    object.uin = options.longs === String ? String(message.uin) : message.uin;
                                else
                                    object.uin = options.longs === String ? $util.Long.prototype.toString.call(message.uin) : options.longs === Number ? new $util.LongBits(message.uin.low >>> 0, message.uin.high >>> 0).toNumber(true) : message.uin;
                            if (message.c2cUnreadMsgCount != null && message.hasOwnProperty("c2cUnreadMsgCount"))
                                if (typeof message.c2cUnreadMsgCount === "number")
                                    object.c2cUnreadMsgCount = options.longs === String ? String(message.c2cUnreadMsgCount) : message.c2cUnreadMsgCount;
                                else
                                    object.c2cUnreadMsgCount = options.longs === String ? $util.Long.prototype.toString.call(message.c2cUnreadMsgCount) : options.longs === Number ? new $util.LongBits(message.c2cUnreadMsgCount.low >>> 0, message.c2cUnreadMsgCount.high >>> 0).toNumber() : message.c2cUnreadMsgCount;
                            if (message.grpUnread != null && message.hasOwnProperty("grpUnread"))
                                if (typeof message.grpUnread === "number")
                                    object.grpUnread = options.longs === String ? String(message.grpUnread) : message.grpUnread;
                                else
                                    object.grpUnread = options.longs === String ? $util.Long.prototype.toString.call(message.grpUnread) : options.longs === Number ? new $util.LongBits(message.grpUnread.low >>> 0, message.grpUnread.high >>> 0).toNumber() : message.grpUnread;
                            if (message.disUnread != null && message.hasOwnProperty("disUnread"))
                                if (typeof message.disUnread === "number")
                                    object.disUnread = options.longs === String ? String(message.disUnread) : message.disUnread;
                                else
                                    object.disUnread = options.longs === String ? $util.Long.prototype.toString.call(message.disUnread) : options.longs === Number ? new $util.LongBits(message.disUnread.low >>> 0, message.disUnread.high >>> 0).toNumber() : message.disUnread;
                            if (message.disSessionList && message.disSessionList.length) {
                                object.disSessionList = [];
                                for (var j = 0; j < message.disSessionList.length; ++j)
                                    object.disSessionList[j] = message.disSessionList[j];
                            }
                            if (message.bindUinUnreadItemList && message.bindUinUnreadItemList.length) {
                                object.bindUinUnreadItemList = [];
                                for (var j = 0; j < message.bindUinUnreadItemList.length; ++j)
                                    object.bindUinUnreadItemList[j] = $root.com.tencent.push.pb.BindUinUnreadItem.toObject(message.bindUinUnreadItemList[j], options);
                            }
                            if (message.specialMessageUnreadList && message.specialMessageUnreadList.length) {
                                object.specialMessageUnreadList = [];
                                for (var j = 0; j < message.specialMessageUnreadList.length; ++j)
                                    object.specialMessageUnreadList[j] = $root.com.tencent.push.pb.SpecialMessageUnRead.toObject(message.specialMessageUnreadList[j], options);
                            }
                            if (message.videoFlag != null && message.hasOwnProperty("videoFlag"))
                                object.videoFlag = message.videoFlag;
                            if (message.verifyUnread != null && message.hasOwnProperty("verifyUnread"))
                                object.verifyUnread = message.verifyUnread;
                            if (message.recommendUnread != null && message.hasOwnProperty("recommendUnread"))
                                object.recommendUnread = message.recommendUnread;
                            if (message.contactsUnread != null && message.hasOwnProperty("contactsUnread"))
                                object.contactsUnread = message.contactsUnread;
                            if (message.publicAccountFolderInfoList && message.publicAccountFolderInfoList.length) {
                                object.publicAccountFolderInfoList = [];
                                for (var j = 0; j < message.publicAccountFolderInfoList.length; ++j)
                                    object.publicAccountFolderInfoList[j] = $root.com.tencent.push.pb.PublicAccountFolderInfo.toObject(message.publicAccountFolderInfoList[j], options);
                            }
                            if (message.documentUnread != null && message.hasOwnProperty("documentUnread"))
                                object.documentUnread = message.documentUnread;
                            if (message.publicAccountSwitch != null && message.hasOwnProperty("publicAccountSwitch"))
                                object.publicAccountSwitch = message.publicAccountSwitch;
                            if (message.notifySwitch != null && message.hasOwnProperty("notifySwitch"))
                                object.notifySwitch = message.notifySwitch;
                            if (message.customUnreadList && message.customUnreadList.length) {
                                object.customUnreadList = [];
                                for (var j = 0; j < message.customUnreadList.length; ++j)
                                    object.customUnreadList[j] = $root.com.tencent.push.pb.CustomUnreadInfo.toObject(message.customUnreadList[j], options);
                            }
                            if (message.bindUinNotifySwitch != null && message.hasOwnProperty("bindUinNotifySwitch"))
                                object.bindUinNotifySwitch = message.bindUinNotifySwitch;
                            if (message.bindUinUnreadStatus != null && message.hasOwnProperty("bindUinUnreadStatus"))
                                object.bindUinUnreadStatus = message.bindUinUnreadStatus;
                            if (message.groupProUnread != null && message.hasOwnProperty("groupProUnread"))
                                object.groupProUnread = message.groupProUnread;
                            if (message.groupProSwitch != null && message.hasOwnProperty("groupProSwitch"))
                                object.groupProSwitch = message.groupProSwitch;
                            if (message.groupProNotifyBoxUnread != null && message.hasOwnProperty("groupProNotifyBoxUnread"))
                                if (typeof message.groupProNotifyBoxUnread === "number")
                                    object.groupProNotifyBoxUnread = options.longs === String ? String(message.groupProNotifyBoxUnread) : message.groupProNotifyBoxUnread;
                                else
                                    object.groupProNotifyBoxUnread = options.longs === String ? $util.Long.prototype.toString.call(message.groupProNotifyBoxUnread) : options.longs === Number ? new $util.LongBits(message.groupProNotifyBoxUnread.low >>> 0, message.groupProNotifyBoxUnread.high >>> 0).toNumber() : message.groupProNotifyBoxUnread;
                            if (message.groupProSubscribedUnread != null && message.hasOwnProperty("groupProSubscribedUnread"))
                                if (typeof message.groupProSubscribedUnread === "number")
                                    object.groupProSubscribedUnread = options.longs === String ? String(message.groupProSubscribedUnread) : message.groupProSubscribedUnread;
                                else
                                    object.groupProSubscribedUnread = options.longs === String ? $util.Long.prototype.toString.call(message.groupProSubscribedUnread) : options.longs === Number ? new $util.LongBits(message.groupProSubscribedUnread.low >>> 0, message.groupProSubscribedUnread.high >>> 0).toNumber() : message.groupProSubscribedUnread;
                            if (message.groupGuildUnread != null && message.hasOwnProperty("groupGuildUnread"))
                                if (typeof message.groupGuildUnread === "number")
                                    object.groupGuildUnread = options.longs === String ? String(message.groupGuildUnread) : message.groupGuildUnread;
                                else
                                    object.groupGuildUnread = options.longs === String ? $util.Long.prototype.toString.call(message.groupGuildUnread) : options.longs === Number ? new $util.LongBits(message.groupGuildUnread.low >>> 0, message.groupGuildUnread.high >>> 0).toNumber() : message.groupGuildUnread;
                            return object;
                        };
    
                        /**
                         * Converts this BackgroundReq to JSON.
                         * @function toJSON
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        BackgroundReq.prototype.toJSON = function toJSON() {
                            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                        };
    
                        /**
                         * Gets the default type url for BackgroundReq
                         * @function getTypeUrl
                         * @memberof com.tencent.push.pb.BackgroundReq
                         * @static
                         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                         * @returns {string} The default type url
                         */
                        BackgroundReq.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                            if (typeUrlPrefix === undefined) {
                                typeUrlPrefix = "type.googleapis.com";
                            }
                            return typeUrlPrefix + "/com.tencent.push.pb.BackgroundReq";
                        };
    
                        return BackgroundReq;
                    })();
    
                    pb.BindUinUnreadItem = (function() {
    
                        /**
                         * Properties of a BindUinUnreadItem.
                         * @memberof com.tencent.push.pb
                         * @interface IBindUinUnreadItem
                         * @property {number|Long|null} [bindUinUnread] BindUinUnreadItem bindUinUnread
                         * @property {number|Long|null} [bindUin] BindUinUnreadItem bindUin
                         * @property {Uint8Array|null} [cookie] BindUinUnreadItem cookie
                         */
    
                        /**
                         * Constructs a new BindUinUnreadItem.
                         * @memberof com.tencent.push.pb
                         * @classdesc Represents a BindUinUnreadItem.
                         * @implements IBindUinUnreadItem
                         * @constructor
                         * @param {com.tencent.push.pb.IBindUinUnreadItem=} [properties] Properties to set
                         */
                        function BindUinUnreadItem(properties) {
                            if (properties)
                                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null)
                                        this[keys[i]] = properties[keys[i]];
                        }
    
                        /**
                         * BindUinUnreadItem bindUinUnread.
                         * @member {number|Long} bindUinUnread
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @instance
                         */
                        BindUinUnreadItem.prototype.bindUinUnread = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * BindUinUnreadItem bindUin.
                         * @member {number|Long} bindUin
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @instance
                         */
                        BindUinUnreadItem.prototype.bindUin = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * BindUinUnreadItem cookie.
                         * @member {Uint8Array} cookie
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @instance
                         */
                        BindUinUnreadItem.prototype.cookie = $util.newBuffer([]);
    
                        /**
                         * Creates a new BindUinUnreadItem instance using the specified properties.
                         * @function create
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @static
                         * @param {com.tencent.push.pb.IBindUinUnreadItem=} [properties] Properties to set
                         * @returns {com.tencent.push.pb.BindUinUnreadItem} BindUinUnreadItem instance
                         */
                        BindUinUnreadItem.create = function create(properties) {
                            return new BindUinUnreadItem(properties);
                        };
    
                        /**
                         * Encodes the specified BindUinUnreadItem message. Does not implicitly {@link com.tencent.push.pb.BindUinUnreadItem.verify|verify} messages.
                         * @function encode
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @static
                         * @param {com.tencent.push.pb.IBindUinUnreadItem} message BindUinUnreadItem message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        BindUinUnreadItem.encode = function encode(message, writer) {
                            if (!writer)
                                writer = $Writer.create();
                            if (message.bindUinUnread != null && Object.hasOwnProperty.call(message, "bindUinUnread"))
                                writer.uint32(/* id 170301, wireType 0 =*/1362408).int64(message.bindUinUnread);
                            if (message.bindUin != null && Object.hasOwnProperty.call(message, "bindUin"))
                                writer.uint32(/* id 170302, wireType 0 =*/1362416).int64(message.bindUin);
                            if (message.cookie != null && Object.hasOwnProperty.call(message, "cookie"))
                                writer.uint32(/* id 170303, wireType 2 =*/1362426).bytes(message.cookie);
                            return writer;
                        };
    
                        /**
                         * Encodes the specified BindUinUnreadItem message, length delimited. Does not implicitly {@link com.tencent.push.pb.BindUinUnreadItem.verify|verify} messages.
                         * @function encodeDelimited
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @static
                         * @param {com.tencent.push.pb.IBindUinUnreadItem} message BindUinUnreadItem message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        BindUinUnreadItem.encodeDelimited = function encodeDelimited(message, writer) {
                            return this.encode(message, writer).ldelim();
                        };
    
                        /**
                         * Decodes a BindUinUnreadItem message from the specified reader or buffer.
                         * @function decode
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {com.tencent.push.pb.BindUinUnreadItem} BindUinUnreadItem
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        BindUinUnreadItem.decode = function decode(reader, length) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.com.tencent.push.pb.BindUinUnreadItem();
                            while (reader.pos < end) {
                                var tag = reader.uint32();
                                switch (tag >>> 3) {
                                case 170301: {
                                        message.bindUinUnread = reader.int64();
                                        break;
                                    }
                                case 170302: {
                                        message.bindUin = reader.int64();
                                        break;
                                    }
                                case 170303: {
                                        message.cookie = reader.bytes();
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
                         * Decodes a BindUinUnreadItem message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {com.tencent.push.pb.BindUinUnreadItem} BindUinUnreadItem
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        BindUinUnreadItem.decodeDelimited = function decodeDelimited(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.uint32());
                        };
    
                        /**
                         * Verifies a BindUinUnreadItem message.
                         * @function verify
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @static
                         * @param {Object.<string,*>} message Plain object to verify
                         * @returns {string|null} `null` if valid, otherwise the reason why it is not
                         */
                        BindUinUnreadItem.verify = function verify(message) {
                            if (typeof message !== "object" || message === null)
                                return "object expected";
                            if (message.bindUinUnread != null && message.hasOwnProperty("bindUinUnread"))
                                if (!$util.isInteger(message.bindUinUnread) && !(message.bindUinUnread && $util.isInteger(message.bindUinUnread.low) && $util.isInteger(message.bindUinUnread.high)))
                                    return "bindUinUnread: integer|Long expected";
                            if (message.bindUin != null && message.hasOwnProperty("bindUin"))
                                if (!$util.isInteger(message.bindUin) && !(message.bindUin && $util.isInteger(message.bindUin.low) && $util.isInteger(message.bindUin.high)))
                                    return "bindUin: integer|Long expected";
                            if (message.cookie != null && message.hasOwnProperty("cookie"))
                                if (!(message.cookie && typeof message.cookie.length === "number" || $util.isString(message.cookie)))
                                    return "cookie: buffer expected";
                            return null;
                        };
    
                        /**
                         * Creates a BindUinUnreadItem message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {com.tencent.push.pb.BindUinUnreadItem} BindUinUnreadItem
                         */
                        BindUinUnreadItem.fromObject = function fromObject(object) {
                            if (object instanceof $root.com.tencent.push.pb.BindUinUnreadItem)
                                return object;
                            var message = new $root.com.tencent.push.pb.BindUinUnreadItem();
                            if (object.bindUinUnread != null)
                                if ($util.Long)
                                    (message.bindUinUnread = $util.Long.fromValue(object.bindUinUnread)).unsigned = false;
                                else if (typeof object.bindUinUnread === "string")
                                    message.bindUinUnread = parseInt(object.bindUinUnread, 10);
                                else if (typeof object.bindUinUnread === "number")
                                    message.bindUinUnread = object.bindUinUnread;
                                else if (typeof object.bindUinUnread === "object")
                                    message.bindUinUnread = new $util.LongBits(object.bindUinUnread.low >>> 0, object.bindUinUnread.high >>> 0).toNumber();
                            if (object.bindUin != null)
                                if ($util.Long)
                                    (message.bindUin = $util.Long.fromValue(object.bindUin)).unsigned = false;
                                else if (typeof object.bindUin === "string")
                                    message.bindUin = parseInt(object.bindUin, 10);
                                else if (typeof object.bindUin === "number")
                                    message.bindUin = object.bindUin;
                                else if (typeof object.bindUin === "object")
                                    message.bindUin = new $util.LongBits(object.bindUin.low >>> 0, object.bindUin.high >>> 0).toNumber();
                            if (object.cookie != null)
                                if (typeof object.cookie === "string")
                                    $util.base64.decode(object.cookie, message.cookie = $util.newBuffer($util.base64.length(object.cookie)), 0);
                                else if (object.cookie.length >= 0)
                                    message.cookie = object.cookie;
                            return message;
                        };
    
                        /**
                         * Creates a plain object from a BindUinUnreadItem message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @static
                         * @param {com.tencent.push.pb.BindUinUnreadItem} message BindUinUnreadItem
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        BindUinUnreadItem.toObject = function toObject(message, options) {
                            if (!options)
                                options = {};
                            var object = {};
                            if (options.defaults) {
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.bindUinUnread = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.bindUinUnread = options.longs === String ? "0" : 0;
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.bindUin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.bindUin = options.longs === String ? "0" : 0;
                                if (options.bytes === String)
                                    object.cookie = "";
                                else {
                                    object.cookie = [];
                                    if (options.bytes !== Array)
                                        object.cookie = $util.newBuffer(object.cookie);
                                }
                            }
                            if (message.bindUinUnread != null && message.hasOwnProperty("bindUinUnread"))
                                if (typeof message.bindUinUnread === "number")
                                    object.bindUinUnread = options.longs === String ? String(message.bindUinUnread) : message.bindUinUnread;
                                else
                                    object.bindUinUnread = options.longs === String ? $util.Long.prototype.toString.call(message.bindUinUnread) : options.longs === Number ? new $util.LongBits(message.bindUinUnread.low >>> 0, message.bindUinUnread.high >>> 0).toNumber() : message.bindUinUnread;
                            if (message.bindUin != null && message.hasOwnProperty("bindUin"))
                                if (typeof message.bindUin === "number")
                                    object.bindUin = options.longs === String ? String(message.bindUin) : message.bindUin;
                                else
                                    object.bindUin = options.longs === String ? $util.Long.prototype.toString.call(message.bindUin) : options.longs === Number ? new $util.LongBits(message.bindUin.low >>> 0, message.bindUin.high >>> 0).toNumber() : message.bindUin;
                            if (message.cookie != null && message.hasOwnProperty("cookie"))
                                object.cookie = options.bytes === String ? $util.base64.encode(message.cookie, 0, message.cookie.length) : options.bytes === Array ? Array.prototype.slice.call(message.cookie) : message.cookie;
                            return object;
                        };
    
                        /**
                         * Converts this BindUinUnreadItem to JSON.
                         * @function toJSON
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        BindUinUnreadItem.prototype.toJSON = function toJSON() {
                            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                        };
    
                        /**
                         * Gets the default type url for BindUinUnreadItem
                         * @function getTypeUrl
                         * @memberof com.tencent.push.pb.BindUinUnreadItem
                         * @static
                         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                         * @returns {string} The default type url
                         */
                        BindUinUnreadItem.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                            if (typeUrlPrefix === undefined) {
                                typeUrlPrefix = "type.googleapis.com";
                            }
                            return typeUrlPrefix + "/com.tencent.push.pb.BindUinUnreadItem";
                        };
    
                        return BindUinUnreadItem;
                    })();
    
                    pb.SpecialMessageUnRead = (function() {
    
                        /**
                         * Properties of a SpecialMessageUnRead.
                         * @memberof com.tencent.push.pb
                         * @interface ISpecialMessageUnRead
                         * @property {number|null} [bindUinUnread] SpecialMessageUnRead bindUinUnread
                         * @property {number|null} [unreadNumber] SpecialMessageUnRead unreadNumber
                         */
    
                        /**
                         * Constructs a new SpecialMessageUnRead.
                         * @memberof com.tencent.push.pb
                         * @classdesc Represents a SpecialMessageUnRead.
                         * @implements ISpecialMessageUnRead
                         * @constructor
                         * @param {com.tencent.push.pb.ISpecialMessageUnRead=} [properties] Properties to set
                         */
                        function SpecialMessageUnRead(properties) {
                            if (properties)
                                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null)
                                        this[keys[i]] = properties[keys[i]];
                        }
    
                        /**
                         * SpecialMessageUnRead bindUinUnread.
                         * @member {number} bindUinUnread
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @instance
                         */
                        SpecialMessageUnRead.prototype.bindUinUnread = 0;
    
                        /**
                         * SpecialMessageUnRead unreadNumber.
                         * @member {number} unreadNumber
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @instance
                         */
                        SpecialMessageUnRead.prototype.unreadNumber = 0;
    
                        /**
                         * Creates a new SpecialMessageUnRead instance using the specified properties.
                         * @function create
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @static
                         * @param {com.tencent.push.pb.ISpecialMessageUnRead=} [properties] Properties to set
                         * @returns {com.tencent.push.pb.SpecialMessageUnRead} SpecialMessageUnRead instance
                         */
                        SpecialMessageUnRead.create = function create(properties) {
                            return new SpecialMessageUnRead(properties);
                        };
    
                        /**
                         * Encodes the specified SpecialMessageUnRead message. Does not implicitly {@link com.tencent.push.pb.SpecialMessageUnRead.verify|verify} messages.
                         * @function encode
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @static
                         * @param {com.tencent.push.pb.ISpecialMessageUnRead} message SpecialMessageUnRead message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        SpecialMessageUnRead.encode = function encode(message, writer) {
                            if (!writer)
                                writer = $Writer.create();
                            if (message.bindUinUnread != null && Object.hasOwnProperty.call(message, "bindUinUnread"))
                                writer.uint32(/* id 170401, wireType 0 =*/1363208).int32(message.bindUinUnread);
                            if (message.unreadNumber != null && Object.hasOwnProperty.call(message, "unreadNumber"))
                                writer.uint32(/* id 170402, wireType 0 =*/1363216).int32(message.unreadNumber);
                            return writer;
                        };
    
                        /**
                         * Encodes the specified SpecialMessageUnRead message, length delimited. Does not implicitly {@link com.tencent.push.pb.SpecialMessageUnRead.verify|verify} messages.
                         * @function encodeDelimited
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @static
                         * @param {com.tencent.push.pb.ISpecialMessageUnRead} message SpecialMessageUnRead message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        SpecialMessageUnRead.encodeDelimited = function encodeDelimited(message, writer) {
                            return this.encode(message, writer).ldelim();
                        };
    
                        /**
                         * Decodes a SpecialMessageUnRead message from the specified reader or buffer.
                         * @function decode
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {com.tencent.push.pb.SpecialMessageUnRead} SpecialMessageUnRead
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        SpecialMessageUnRead.decode = function decode(reader, length) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.com.tencent.push.pb.SpecialMessageUnRead();
                            while (reader.pos < end) {
                                var tag = reader.uint32();
                                switch (tag >>> 3) {
                                case 170401: {
                                        message.bindUinUnread = reader.int32();
                                        break;
                                    }
                                case 170402: {
                                        message.unreadNumber = reader.int32();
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
                         * Decodes a SpecialMessageUnRead message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {com.tencent.push.pb.SpecialMessageUnRead} SpecialMessageUnRead
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        SpecialMessageUnRead.decodeDelimited = function decodeDelimited(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.uint32());
                        };
    
                        /**
                         * Verifies a SpecialMessageUnRead message.
                         * @function verify
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @static
                         * @param {Object.<string,*>} message Plain object to verify
                         * @returns {string|null} `null` if valid, otherwise the reason why it is not
                         */
                        SpecialMessageUnRead.verify = function verify(message) {
                            if (typeof message !== "object" || message === null)
                                return "object expected";
                            if (message.bindUinUnread != null && message.hasOwnProperty("bindUinUnread"))
                                if (!$util.isInteger(message.bindUinUnread))
                                    return "bindUinUnread: integer expected";
                            if (message.unreadNumber != null && message.hasOwnProperty("unreadNumber"))
                                if (!$util.isInteger(message.unreadNumber))
                                    return "unreadNumber: integer expected";
                            return null;
                        };
    
                        /**
                         * Creates a SpecialMessageUnRead message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {com.tencent.push.pb.SpecialMessageUnRead} SpecialMessageUnRead
                         */
                        SpecialMessageUnRead.fromObject = function fromObject(object) {
                            if (object instanceof $root.com.tencent.push.pb.SpecialMessageUnRead)
                                return object;
                            var message = new $root.com.tencent.push.pb.SpecialMessageUnRead();
                            if (object.bindUinUnread != null)
                                message.bindUinUnread = object.bindUinUnread | 0;
                            if (object.unreadNumber != null)
                                message.unreadNumber = object.unreadNumber | 0;
                            return message;
                        };
    
                        /**
                         * Creates a plain object from a SpecialMessageUnRead message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @static
                         * @param {com.tencent.push.pb.SpecialMessageUnRead} message SpecialMessageUnRead
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        SpecialMessageUnRead.toObject = function toObject(message, options) {
                            if (!options)
                                options = {};
                            var object = {};
                            if (options.defaults) {
                                object.bindUinUnread = 0;
                                object.unreadNumber = 0;
                            }
                            if (message.bindUinUnread != null && message.hasOwnProperty("bindUinUnread"))
                                object.bindUinUnread = message.bindUinUnread;
                            if (message.unreadNumber != null && message.hasOwnProperty("unreadNumber"))
                                object.unreadNumber = message.unreadNumber;
                            return object;
                        };
    
                        /**
                         * Converts this SpecialMessageUnRead to JSON.
                         * @function toJSON
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        SpecialMessageUnRead.prototype.toJSON = function toJSON() {
                            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                        };
    
                        /**
                         * Gets the default type url for SpecialMessageUnRead
                         * @function getTypeUrl
                         * @memberof com.tencent.push.pb.SpecialMessageUnRead
                         * @static
                         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                         * @returns {string} The default type url
                         */
                        SpecialMessageUnRead.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                            if (typeUrlPrefix === undefined) {
                                typeUrlPrefix = "type.googleapis.com";
                            }
                            return typeUrlPrefix + "/com.tencent.push.pb.SpecialMessageUnRead";
                        };
    
                        return SpecialMessageUnRead;
                    })();
    
                    pb.PublicAccountFolderInfo = (function() {
    
                        /**
                         * Properties of a PublicAccountFolderInfo.
                         * @memberof com.tencent.push.pb
                         * @interface IPublicAccountFolderInfo
                         * @property {number|null} [folderType] PublicAccountFolderInfo folderType
                         * @property {number|null} [folderUnread] PublicAccountFolderInfo folderUnread
                         * @property {number|null} [folderStatus] PublicAccountFolderInfo folderStatus
                         * @property {number|Long|null} [dwTimeStamp] PublicAccountFolderInfo dwTimeStamp
                         */
    
                        /**
                         * Constructs a new PublicAccountFolderInfo.
                         * @memberof com.tencent.push.pb
                         * @classdesc Represents a PublicAccountFolderInfo.
                         * @implements IPublicAccountFolderInfo
                         * @constructor
                         * @param {com.tencent.push.pb.IPublicAccountFolderInfo=} [properties] Properties to set
                         */
                        function PublicAccountFolderInfo(properties) {
                            if (properties)
                                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null)
                                        this[keys[i]] = properties[keys[i]];
                        }
    
                        /**
                         * PublicAccountFolderInfo folderType.
                         * @member {number} folderType
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @instance
                         */
                        PublicAccountFolderInfo.prototype.folderType = 0;
    
                        /**
                         * PublicAccountFolderInfo folderUnread.
                         * @member {number} folderUnread
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @instance
                         */
                        PublicAccountFolderInfo.prototype.folderUnread = 0;
    
                        /**
                         * PublicAccountFolderInfo folderStatus.
                         * @member {number} folderStatus
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @instance
                         */
                        PublicAccountFolderInfo.prototype.folderStatus = 0;
    
                        /**
                         * PublicAccountFolderInfo dwTimeStamp.
                         * @member {number|Long} dwTimeStamp
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @instance
                         */
                        PublicAccountFolderInfo.prototype.dwTimeStamp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * Creates a new PublicAccountFolderInfo instance using the specified properties.
                         * @function create
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @static
                         * @param {com.tencent.push.pb.IPublicAccountFolderInfo=} [properties] Properties to set
                         * @returns {com.tencent.push.pb.PublicAccountFolderInfo} PublicAccountFolderInfo instance
                         */
                        PublicAccountFolderInfo.create = function create(properties) {
                            return new PublicAccountFolderInfo(properties);
                        };
    
                        /**
                         * Encodes the specified PublicAccountFolderInfo message. Does not implicitly {@link com.tencent.push.pb.PublicAccountFolderInfo.verify|verify} messages.
                         * @function encode
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @static
                         * @param {com.tencent.push.pb.IPublicAccountFolderInfo} message PublicAccountFolderInfo message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        PublicAccountFolderInfo.encode = function encode(message, writer) {
                            if (!writer)
                                writer = $Writer.create();
                            if (message.folderType != null && Object.hasOwnProperty.call(message, "folderType"))
                                writer.uint32(/* id 170501, wireType 0 =*/1364008).uint32(message.folderType);
                            if (message.folderUnread != null && Object.hasOwnProperty.call(message, "folderUnread"))
                                writer.uint32(/* id 170502, wireType 0 =*/1364016).uint32(message.folderUnread);
                            if (message.folderStatus != null && Object.hasOwnProperty.call(message, "folderStatus"))
                                writer.uint32(/* id 170503, wireType 0 =*/1364024).uint32(message.folderStatus);
                            if (message.dwTimeStamp != null && Object.hasOwnProperty.call(message, "dwTimeStamp"))
                                writer.uint32(/* id 170504, wireType 0 =*/1364032).int64(message.dwTimeStamp);
                            return writer;
                        };
    
                        /**
                         * Encodes the specified PublicAccountFolderInfo message, length delimited. Does not implicitly {@link com.tencent.push.pb.PublicAccountFolderInfo.verify|verify} messages.
                         * @function encodeDelimited
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @static
                         * @param {com.tencent.push.pb.IPublicAccountFolderInfo} message PublicAccountFolderInfo message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        PublicAccountFolderInfo.encodeDelimited = function encodeDelimited(message, writer) {
                            return this.encode(message, writer).ldelim();
                        };
    
                        /**
                         * Decodes a PublicAccountFolderInfo message from the specified reader or buffer.
                         * @function decode
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {com.tencent.push.pb.PublicAccountFolderInfo} PublicAccountFolderInfo
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        PublicAccountFolderInfo.decode = function decode(reader, length) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.com.tencent.push.pb.PublicAccountFolderInfo();
                            while (reader.pos < end) {
                                var tag = reader.uint32();
                                switch (tag >>> 3) {
                                case 170501: {
                                        message.folderType = reader.uint32();
                                        break;
                                    }
                                case 170502: {
                                        message.folderUnread = reader.uint32();
                                        break;
                                    }
                                case 170503: {
                                        message.folderStatus = reader.uint32();
                                        break;
                                    }
                                case 170504: {
                                        message.dwTimeStamp = reader.int64();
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
                         * Decodes a PublicAccountFolderInfo message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {com.tencent.push.pb.PublicAccountFolderInfo} PublicAccountFolderInfo
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        PublicAccountFolderInfo.decodeDelimited = function decodeDelimited(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.uint32());
                        };
    
                        /**
                         * Verifies a PublicAccountFolderInfo message.
                         * @function verify
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @static
                         * @param {Object.<string,*>} message Plain object to verify
                         * @returns {string|null} `null` if valid, otherwise the reason why it is not
                         */
                        PublicAccountFolderInfo.verify = function verify(message) {
                            if (typeof message !== "object" || message === null)
                                return "object expected";
                            if (message.folderType != null && message.hasOwnProperty("folderType"))
                                if (!$util.isInteger(message.folderType))
                                    return "folderType: integer expected";
                            if (message.folderUnread != null && message.hasOwnProperty("folderUnread"))
                                if (!$util.isInteger(message.folderUnread))
                                    return "folderUnread: integer expected";
                            if (message.folderStatus != null && message.hasOwnProperty("folderStatus"))
                                if (!$util.isInteger(message.folderStatus))
                                    return "folderStatus: integer expected";
                            if (message.dwTimeStamp != null && message.hasOwnProperty("dwTimeStamp"))
                                if (!$util.isInteger(message.dwTimeStamp) && !(message.dwTimeStamp && $util.isInteger(message.dwTimeStamp.low) && $util.isInteger(message.dwTimeStamp.high)))
                                    return "dwTimeStamp: integer|Long expected";
                            return null;
                        };
    
                        /**
                         * Creates a PublicAccountFolderInfo message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {com.tencent.push.pb.PublicAccountFolderInfo} PublicAccountFolderInfo
                         */
                        PublicAccountFolderInfo.fromObject = function fromObject(object) {
                            if (object instanceof $root.com.tencent.push.pb.PublicAccountFolderInfo)
                                return object;
                            var message = new $root.com.tencent.push.pb.PublicAccountFolderInfo();
                            if (object.folderType != null)
                                message.folderType = object.folderType >>> 0;
                            if (object.folderUnread != null)
                                message.folderUnread = object.folderUnread >>> 0;
                            if (object.folderStatus != null)
                                message.folderStatus = object.folderStatus >>> 0;
                            if (object.dwTimeStamp != null)
                                if ($util.Long)
                                    (message.dwTimeStamp = $util.Long.fromValue(object.dwTimeStamp)).unsigned = false;
                                else if (typeof object.dwTimeStamp === "string")
                                    message.dwTimeStamp = parseInt(object.dwTimeStamp, 10);
                                else if (typeof object.dwTimeStamp === "number")
                                    message.dwTimeStamp = object.dwTimeStamp;
                                else if (typeof object.dwTimeStamp === "object")
                                    message.dwTimeStamp = new $util.LongBits(object.dwTimeStamp.low >>> 0, object.dwTimeStamp.high >>> 0).toNumber();
                            return message;
                        };
    
                        /**
                         * Creates a plain object from a PublicAccountFolderInfo message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @static
                         * @param {com.tencent.push.pb.PublicAccountFolderInfo} message PublicAccountFolderInfo
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        PublicAccountFolderInfo.toObject = function toObject(message, options) {
                            if (!options)
                                options = {};
                            var object = {};
                            if (options.defaults) {
                                object.folderType = 0;
                                object.folderUnread = 0;
                                object.folderStatus = 0;
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.dwTimeStamp = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.dwTimeStamp = options.longs === String ? "0" : 0;
                            }
                            if (message.folderType != null && message.hasOwnProperty("folderType"))
                                object.folderType = message.folderType;
                            if (message.folderUnread != null && message.hasOwnProperty("folderUnread"))
                                object.folderUnread = message.folderUnread;
                            if (message.folderStatus != null && message.hasOwnProperty("folderStatus"))
                                object.folderStatus = message.folderStatus;
                            if (message.dwTimeStamp != null && message.hasOwnProperty("dwTimeStamp"))
                                if (typeof message.dwTimeStamp === "number")
                                    object.dwTimeStamp = options.longs === String ? String(message.dwTimeStamp) : message.dwTimeStamp;
                                else
                                    object.dwTimeStamp = options.longs === String ? $util.Long.prototype.toString.call(message.dwTimeStamp) : options.longs === Number ? new $util.LongBits(message.dwTimeStamp.low >>> 0, message.dwTimeStamp.high >>> 0).toNumber() : message.dwTimeStamp;
                            return object;
                        };
    
                        /**
                         * Converts this PublicAccountFolderInfo to JSON.
                         * @function toJSON
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        PublicAccountFolderInfo.prototype.toJSON = function toJSON() {
                            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                        };
    
                        /**
                         * Gets the default type url for PublicAccountFolderInfo
                         * @function getTypeUrl
                         * @memberof com.tencent.push.pb.PublicAccountFolderInfo
                         * @static
                         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                         * @returns {string} The default type url
                         */
                        PublicAccountFolderInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                            if (typeUrlPrefix === undefined) {
                                typeUrlPrefix = "type.googleapis.com";
                            }
                            return typeUrlPrefix + "/com.tencent.push.pb.PublicAccountFolderInfo";
                        };
    
                        return PublicAccountFolderInfo;
                    })();
    
                    pb.CustomUnreadInfo = (function() {
    
                        /**
                         * Properties of a CustomUnreadInfo.
                         * @memberof com.tencent.push.pb
                         * @interface ICustomUnreadInfo
                         * @property {number|null} [type] CustomUnreadInfo type
                         * @property {number|Long|null} [key] CustomUnreadInfo key
                         * @property {number|null} [unread] CustomUnreadInfo unread
                         * @property {number|null} [status] CustomUnreadInfo status
                         */
    
                        /**
                         * Constructs a new CustomUnreadInfo.
                         * @memberof com.tencent.push.pb
                         * @classdesc Represents a CustomUnreadInfo.
                         * @implements ICustomUnreadInfo
                         * @constructor
                         * @param {com.tencent.push.pb.ICustomUnreadInfo=} [properties] Properties to set
                         */
                        function CustomUnreadInfo(properties) {
                            if (properties)
                                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                                    if (properties[keys[i]] != null)
                                        this[keys[i]] = properties[keys[i]];
                        }
    
                        /**
                         * CustomUnreadInfo type.
                         * @member {number} type
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @instance
                         */
                        CustomUnreadInfo.prototype.type = 0;
    
                        /**
                         * CustomUnreadInfo key.
                         * @member {number|Long} key
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @instance
                         */
                        CustomUnreadInfo.prototype.key = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
    
                        /**
                         * CustomUnreadInfo unread.
                         * @member {number} unread
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @instance
                         */
                        CustomUnreadInfo.prototype.unread = 0;
    
                        /**
                         * CustomUnreadInfo status.
                         * @member {number} status
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @instance
                         */
                        CustomUnreadInfo.prototype.status = 0;
    
                        /**
                         * Creates a new CustomUnreadInfo instance using the specified properties.
                         * @function create
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @static
                         * @param {com.tencent.push.pb.ICustomUnreadInfo=} [properties] Properties to set
                         * @returns {com.tencent.push.pb.CustomUnreadInfo} CustomUnreadInfo instance
                         */
                        CustomUnreadInfo.create = function create(properties) {
                            return new CustomUnreadInfo(properties);
                        };
    
                        /**
                         * Encodes the specified CustomUnreadInfo message. Does not implicitly {@link com.tencent.push.pb.CustomUnreadInfo.verify|verify} messages.
                         * @function encode
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @static
                         * @param {com.tencent.push.pb.ICustomUnreadInfo} message CustomUnreadInfo message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        CustomUnreadInfo.encode = function encode(message, writer) {
                            if (!writer)
                                writer = $Writer.create();
                            if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                                writer.uint32(/* id 170601, wireType 0 =*/1364808).uint32(message.type);
                            if (message.key != null && Object.hasOwnProperty.call(message, "key"))
                                writer.uint32(/* id 170602, wireType 0 =*/1364816).int64(message.key);
                            if (message.unread != null && Object.hasOwnProperty.call(message, "unread"))
                                writer.uint32(/* id 170603, wireType 0 =*/1364824).uint32(message.unread);
                            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                                writer.uint32(/* id 170604, wireType 0 =*/1364832).uint32(message.status);
                            return writer;
                        };
    
                        /**
                         * Encodes the specified CustomUnreadInfo message, length delimited. Does not implicitly {@link com.tencent.push.pb.CustomUnreadInfo.verify|verify} messages.
                         * @function encodeDelimited
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @static
                         * @param {com.tencent.push.pb.ICustomUnreadInfo} message CustomUnreadInfo message or plain object to encode
                         * @param {$protobuf.Writer} [writer] Writer to encode to
                         * @returns {$protobuf.Writer} Writer
                         */
                        CustomUnreadInfo.encodeDelimited = function encodeDelimited(message, writer) {
                            return this.encode(message, writer).ldelim();
                        };
    
                        /**
                         * Decodes a CustomUnreadInfo message from the specified reader or buffer.
                         * @function decode
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @param {number} [length] Message length if known beforehand
                         * @returns {com.tencent.push.pb.CustomUnreadInfo} CustomUnreadInfo
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        CustomUnreadInfo.decode = function decode(reader, length) {
                            if (!(reader instanceof $Reader))
                                reader = $Reader.create(reader);
                            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.com.tencent.push.pb.CustomUnreadInfo();
                            while (reader.pos < end) {
                                var tag = reader.uint32();
                                switch (tag >>> 3) {
                                case 170601: {
                                        message.type = reader.uint32();
                                        break;
                                    }
                                case 170602: {
                                        message.key = reader.int64();
                                        break;
                                    }
                                case 170603: {
                                        message.unread = reader.uint32();
                                        break;
                                    }
                                case 170604: {
                                        message.status = reader.uint32();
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
                         * Decodes a CustomUnreadInfo message from the specified reader or buffer, length delimited.
                         * @function decodeDelimited
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @static
                         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                         * @returns {com.tencent.push.pb.CustomUnreadInfo} CustomUnreadInfo
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        CustomUnreadInfo.decodeDelimited = function decodeDelimited(reader) {
                            if (!(reader instanceof $Reader))
                                reader = new $Reader(reader);
                            return this.decode(reader, reader.uint32());
                        };
    
                        /**
                         * Verifies a CustomUnreadInfo message.
                         * @function verify
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @static
                         * @param {Object.<string,*>} message Plain object to verify
                         * @returns {string|null} `null` if valid, otherwise the reason why it is not
                         */
                        CustomUnreadInfo.verify = function verify(message) {
                            if (typeof message !== "object" || message === null)
                                return "object expected";
                            if (message.type != null && message.hasOwnProperty("type"))
                                if (!$util.isInteger(message.type))
                                    return "type: integer expected";
                            if (message.key != null && message.hasOwnProperty("key"))
                                if (!$util.isInteger(message.key) && !(message.key && $util.isInteger(message.key.low) && $util.isInteger(message.key.high)))
                                    return "key: integer|Long expected";
                            if (message.unread != null && message.hasOwnProperty("unread"))
                                if (!$util.isInteger(message.unread))
                                    return "unread: integer expected";
                            if (message.status != null && message.hasOwnProperty("status"))
                                if (!$util.isInteger(message.status))
                                    return "status: integer expected";
                            return null;
                        };
    
                        /**
                         * Creates a CustomUnreadInfo message from a plain object. Also converts values to their respective internal types.
                         * @function fromObject
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @static
                         * @param {Object.<string,*>} object Plain object
                         * @returns {com.tencent.push.pb.CustomUnreadInfo} CustomUnreadInfo
                         */
                        CustomUnreadInfo.fromObject = function fromObject(object) {
                            if (object instanceof $root.com.tencent.push.pb.CustomUnreadInfo)
                                return object;
                            var message = new $root.com.tencent.push.pb.CustomUnreadInfo();
                            if (object.type != null)
                                message.type = object.type >>> 0;
                            if (object.key != null)
                                if ($util.Long)
                                    (message.key = $util.Long.fromValue(object.key)).unsigned = false;
                                else if (typeof object.key === "string")
                                    message.key = parseInt(object.key, 10);
                                else if (typeof object.key === "number")
                                    message.key = object.key;
                                else if (typeof object.key === "object")
                                    message.key = new $util.LongBits(object.key.low >>> 0, object.key.high >>> 0).toNumber();
                            if (object.unread != null)
                                message.unread = object.unread >>> 0;
                            if (object.status != null)
                                message.status = object.status >>> 0;
                            return message;
                        };
    
                        /**
                         * Creates a plain object from a CustomUnreadInfo message. Also converts values to other types if specified.
                         * @function toObject
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @static
                         * @param {com.tencent.push.pb.CustomUnreadInfo} message CustomUnreadInfo
                         * @param {$protobuf.IConversionOptions} [options] Conversion options
                         * @returns {Object.<string,*>} Plain object
                         */
                        CustomUnreadInfo.toObject = function toObject(message, options) {
                            if (!options)
                                options = {};
                            var object = {};
                            if (options.defaults) {
                                object.type = 0;
                                if ($util.Long) {
                                    var long = new $util.Long(0, 0, false);
                                    object.key = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                                } else
                                    object.key = options.longs === String ? "0" : 0;
                                object.unread = 0;
                                object.status = 0;
                            }
                            if (message.type != null && message.hasOwnProperty("type"))
                                object.type = message.type;
                            if (message.key != null && message.hasOwnProperty("key"))
                                if (typeof message.key === "number")
                                    object.key = options.longs === String ? String(message.key) : message.key;
                                else
                                    object.key = options.longs === String ? $util.Long.prototype.toString.call(message.key) : options.longs === Number ? new $util.LongBits(message.key.low >>> 0, message.key.high >>> 0).toNumber() : message.key;
                            if (message.unread != null && message.hasOwnProperty("unread"))
                                object.unread = message.unread;
                            if (message.status != null && message.hasOwnProperty("status"))
                                object.status = message.status;
                            return object;
                        };
    
                        /**
                         * Converts this CustomUnreadInfo to JSON.
                         * @function toJSON
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @instance
                         * @returns {Object.<string,*>} JSON object
                         */
                        CustomUnreadInfo.prototype.toJSON = function toJSON() {
                            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                        };
    
                        /**
                         * Gets the default type url for CustomUnreadInfo
                         * @function getTypeUrl
                         * @memberof com.tencent.push.pb.CustomUnreadInfo
                         * @static
                         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                         * @returns {string} The default type url
                         */
                        CustomUnreadInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                            if (typeUrlPrefix === undefined) {
                                typeUrlPrefix = "type.googleapis.com";
                            }
                            return typeUrlPrefix + "/com.tencent.push.pb.CustomUnreadInfo";
                        };
    
                        return CustomUnreadInfo;
                    })();
    
                    return pb;
                })();
    
                return push;
            })();
    
            return tencent;
        })();
    
        return com;
    })();

    return $root;
});
