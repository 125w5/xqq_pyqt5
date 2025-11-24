/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from "@ohos/protobufjs";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const tencent = $root.tencent = (() => {

    /**
     * Namespace tencent.
     * @exports tencent
     * @namespace
     */
    const tencent = {};

    tencent.mobileim = (function() {

        /**
         * Namespace mobileim.
         * @memberof tencent
         * @namespace
         */
        const mobileim = {};

        mobileim.structmsg = (function() {

            /**
             * Namespace structmsg.
             * @memberof tencent.mobileim
             * @namespace
             */
            const structmsg = {};

            /**
             * SystemMsgActionType enum.
             * @name tencent.mobileim.structmsg.SystemMsgActionType
             * @enum {number}
             * @property {number} FRIEND_AGREE=1 FRIEND_AGREE value
             * @property {number} FRIEND_AGREE_AND_ADD=2 FRIEND_AGREE_AND_ADD value
             * @property {number} FRIEND_REJECT=3 FRIEND_REJECT value
             * @property {number} FRIEND_IGNORE=4 FRIEND_IGNORE value
             * @property {number} GROUP_AGREE=11 GROUP_AGREE value
             * @property {number} GROUP_REJECT=12 GROUP_REJECT value
             * @property {number} GROUP_REJECT_AND_BLACKLIST=13 GROUP_REJECT_AND_BLACKLIST value
             * @property {number} GROUP_IGNORE=14 GROUP_IGNORE value
             * @property {number} GROUP_DEL=15 GROUP_DEL value
             * @property {number} GROUP_FOLLOW=16 GROUP_FOLLOW value
             */
            structmsg.SystemMsgActionType = (function() {
                const valuesById = {}, values = Object.create(valuesById);
                values[valuesById[1] = "FRIEND_AGREE"] = 1;
                values[valuesById[2] = "FRIEND_AGREE_AND_ADD"] = 2;
                values[valuesById[3] = "FRIEND_REJECT"] = 3;
                values[valuesById[4] = "FRIEND_IGNORE"] = 4;
                values[valuesById[11] = "GROUP_AGREE"] = 11;
                values[valuesById[12] = "GROUP_REJECT"] = 12;
                values[valuesById[13] = "GROUP_REJECT_AND_BLACKLIST"] = 13;
                values[valuesById[14] = "GROUP_IGNORE"] = 14;
                values[valuesById[15] = "GROUP_DEL"] = 15;
                values[valuesById[16] = "GROUP_FOLLOW"] = 16;
                return values;
            })();

            structmsg.AddFrdSNInfo = (function() {

                /**
                 * Properties of an AddFrdSNInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IAddFrdSNInfo
                 * @property {number|null} [uint32NotSeeDynamic] AddFrdSNInfo uint32NotSeeDynamic
                 * @property {number|null} [uint32SetSn] AddFrdSNInfo uint32SetSn
                 */

                /**
                 * Constructs a new AddFrdSNInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents an AddFrdSNInfo.
                 * @implements IAddFrdSNInfo
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IAddFrdSNInfo=} [properties] Properties to set
                 */
                function AddFrdSNInfo(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * AddFrdSNInfo uint32NotSeeDynamic.
                 * @member {number} uint32NotSeeDynamic
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @instance
                 */
                AddFrdSNInfo.prototype.uint32NotSeeDynamic = 0;

                /**
                 * AddFrdSNInfo uint32SetSn.
                 * @member {number} uint32SetSn
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @instance
                 */
                AddFrdSNInfo.prototype.uint32SetSn = 0;

                /**
                 * Creates a new AddFrdSNInfo instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IAddFrdSNInfo=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.AddFrdSNInfo} AddFrdSNInfo instance
                 */
                AddFrdSNInfo.create = function create(properties) {
                    return new AddFrdSNInfo(properties);
                };

                /**
                 * Encodes the specified AddFrdSNInfo message. Does not implicitly {@link tencent.mobileim.structmsg.AddFrdSNInfo.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IAddFrdSNInfo} message AddFrdSNInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                AddFrdSNInfo.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.uint32NotSeeDynamic != null && Object.hasOwnProperty.call(message, "uint32NotSeeDynamic"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.uint32NotSeeDynamic);
                    if (message.uint32SetSn != null && Object.hasOwnProperty.call(message, "uint32SetSn"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.uint32SetSn);
                    return writer;
                };

                /**
                 * Encodes the specified AddFrdSNInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.AddFrdSNInfo.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IAddFrdSNInfo} message AddFrdSNInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                AddFrdSNInfo.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes an AddFrdSNInfo message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.AddFrdSNInfo} AddFrdSNInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                AddFrdSNInfo.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.AddFrdSNInfo();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.uint32NotSeeDynamic = reader.uint32();
                                break;
                            }
                        case 2: {
                                message.uint32SetSn = reader.uint32();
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
                 * Decodes an AddFrdSNInfo message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.AddFrdSNInfo} AddFrdSNInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                AddFrdSNInfo.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies an AddFrdSNInfo message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                AddFrdSNInfo.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.uint32NotSeeDynamic != null && message.hasOwnProperty("uint32NotSeeDynamic"))
                        if (!$util.isInteger(message.uint32NotSeeDynamic))
                            return "uint32NotSeeDynamic: integer expected";
                    if (message.uint32SetSn != null && message.hasOwnProperty("uint32SetSn"))
                        if (!$util.isInteger(message.uint32SetSn))
                            return "uint32SetSn: integer expected";
                    return null;
                };

                /**
                 * Creates an AddFrdSNInfo message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.AddFrdSNInfo} AddFrdSNInfo
                 */
                AddFrdSNInfo.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.AddFrdSNInfo)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.AddFrdSNInfo();
                    if (object.uint32NotSeeDynamic != null)
                        message.uint32NotSeeDynamic = object.uint32NotSeeDynamic >>> 0;
                    if (object.uint32SetSn != null)
                        message.uint32SetSn = object.uint32SetSn >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from an AddFrdSNInfo message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.AddFrdSNInfo} message AddFrdSNInfo
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                AddFrdSNInfo.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.uint32NotSeeDynamic = 0;
                        object.uint32SetSn = 0;
                    }
                    if (message.uint32NotSeeDynamic != null && message.hasOwnProperty("uint32NotSeeDynamic"))
                        object.uint32NotSeeDynamic = message.uint32NotSeeDynamic;
                    if (message.uint32SetSn != null && message.hasOwnProperty("uint32SetSn"))
                        object.uint32SetSn = message.uint32SetSn;
                    return object;
                };

                /**
                 * Converts this AddFrdSNInfo to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                AddFrdSNInfo.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for AddFrdSNInfo
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.AddFrdSNInfo
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                AddFrdSNInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.AddFrdSNInfo";
                };

                return AddFrdSNInfo;
            })();

            structmsg.SystemMsgActionInfo = (function() {

                /**
                 * Properties of a SystemMsgActionInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @interface ISystemMsgActionInfo
                 * @property {tencent.mobileim.structmsg.SystemMsgActionType|null} [type] SystemMsgActionInfo type
                 * @property {number|Long|null} [groupCode] SystemMsgActionInfo groupCode
                 * @property {Uint8Array|null} [sig] SystemMsgActionInfo sig
                 * @property {string|null} [msg] SystemMsgActionInfo msg
                 * @property {number|null} [groupId] SystemMsgActionInfo groupId
                 * @property {string|null} [remark] SystemMsgActionInfo remark
                 * @property {boolean|null} [blacklist] SystemMsgActionInfo blacklist
                 * @property {tencent.mobileim.structmsg.IAddFrdSNInfo|null} [addFrdSNInfo] SystemMsgActionInfo addFrdSNInfo
                 * @property {number|null} [uint32ReqMsgType] SystemMsgActionInfo uint32ReqMsgType
                 */

                /**
                 * Constructs a new SystemMsgActionInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a SystemMsgActionInfo.
                 * @implements ISystemMsgActionInfo
                 * @constructor
                 * @param {tencent.mobileim.structmsg.ISystemMsgActionInfo=} [properties] Properties to set
                 */
                function SystemMsgActionInfo(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * SystemMsgActionInfo type.
                 * @member {tencent.mobileim.structmsg.SystemMsgActionType} type
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 */
                SystemMsgActionInfo.prototype.type = 1;

                /**
                 * SystemMsgActionInfo groupCode.
                 * @member {number|Long} groupCode
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 */
                SystemMsgActionInfo.prototype.groupCode = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * SystemMsgActionInfo sig.
                 * @member {Uint8Array} sig
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 */
                SystemMsgActionInfo.prototype.sig = $util.newBuffer([]);

                /**
                 * SystemMsgActionInfo msg.
                 * @member {string} msg
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 */
                SystemMsgActionInfo.prototype.msg = "";

                /**
                 * SystemMsgActionInfo groupId.
                 * @member {number} groupId
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 */
                SystemMsgActionInfo.prototype.groupId = 0;

                /**
                 * SystemMsgActionInfo remark.
                 * @member {string} remark
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 */
                SystemMsgActionInfo.prototype.remark = "";

                /**
                 * SystemMsgActionInfo blacklist.
                 * @member {boolean} blacklist
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 */
                SystemMsgActionInfo.prototype.blacklist = false;

                /**
                 * SystemMsgActionInfo addFrdSNInfo.
                 * @member {tencent.mobileim.structmsg.IAddFrdSNInfo|null|undefined} addFrdSNInfo
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 */
                SystemMsgActionInfo.prototype.addFrdSNInfo = null;

                /**
                 * SystemMsgActionInfo uint32ReqMsgType.
                 * @member {number} uint32ReqMsgType
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 */
                SystemMsgActionInfo.prototype.uint32ReqMsgType = 0;

                /**
                 * Creates a new SystemMsgActionInfo instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.ISystemMsgActionInfo=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.SystemMsgActionInfo} SystemMsgActionInfo instance
                 */
                SystemMsgActionInfo.create = function create(properties) {
                    return new SystemMsgActionInfo(properties);
                };

                /**
                 * Encodes the specified SystemMsgActionInfo message. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsgActionInfo.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.ISystemMsgActionInfo} message SystemMsgActionInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SystemMsgActionInfo.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.type);
                    if (message.groupCode != null && Object.hasOwnProperty.call(message, "groupCode"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.groupCode);
                    if (message.sig != null && Object.hasOwnProperty.call(message, "sig"))
                        writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.sig);
                    if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                        writer.uint32(/* id 50, wireType 2 =*/402).string(message.msg);
                    if (message.groupId != null && Object.hasOwnProperty.call(message, "groupId"))
                        writer.uint32(/* id 51, wireType 0 =*/408).uint32(message.groupId);
                    if (message.remark != null && Object.hasOwnProperty.call(message, "remark"))
                        writer.uint32(/* id 52, wireType 2 =*/418).string(message.remark);
                    if (message.blacklist != null && Object.hasOwnProperty.call(message, "blacklist"))
                        writer.uint32(/* id 53, wireType 0 =*/424).bool(message.blacklist);
                    if (message.addFrdSNInfo != null && Object.hasOwnProperty.call(message, "addFrdSNInfo"))
                        $root.tencent.mobileim.structmsg.AddFrdSNInfo.encode(message.addFrdSNInfo, writer.uint32(/* id 54, wireType 2 =*/434).fork()).ldelim();
                    if (message.uint32ReqMsgType != null && Object.hasOwnProperty.call(message, "uint32ReqMsgType"))
                        writer.uint32(/* id 55, wireType 0 =*/440).uint32(message.uint32ReqMsgType);
                    return writer;
                };

                /**
                 * Encodes the specified SystemMsgActionInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsgActionInfo.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.ISystemMsgActionInfo} message SystemMsgActionInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SystemMsgActionInfo.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a SystemMsgActionInfo message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.SystemMsgActionInfo} SystemMsgActionInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SystemMsgActionInfo.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.SystemMsgActionInfo();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.type = reader.int32();
                                break;
                            }
                        case 2: {
                                message.groupCode = reader.uint64();
                                break;
                            }
                        case 3: {
                                message.sig = reader.bytes();
                                break;
                            }
                        case 50: {
                                message.msg = reader.string();
                                break;
                            }
                        case 51: {
                                message.groupId = reader.uint32();
                                break;
                            }
                        case 52: {
                                message.remark = reader.string();
                                break;
                            }
                        case 53: {
                                message.blacklist = reader.bool();
                                break;
                            }
                        case 54: {
                                message.addFrdSNInfo = $root.tencent.mobileim.structmsg.AddFrdSNInfo.decode(reader, reader.uint32());
                                break;
                            }
                        case 55: {
                                message.uint32ReqMsgType = reader.uint32();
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
                 * Decodes a SystemMsgActionInfo message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.SystemMsgActionInfo} SystemMsgActionInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SystemMsgActionInfo.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a SystemMsgActionInfo message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SystemMsgActionInfo.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.type != null && message.hasOwnProperty("type"))
                        switch (message.type) {
                        default:
                            return "type: enum value expected";
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                        case 11:
                        case 12:
                        case 13:
                        case 14:
                        case 15:
                        case 16:
                            break;
                        }
                    if (message.groupCode != null && message.hasOwnProperty("groupCode"))
                        if (!$util.isInteger(message.groupCode) && !(message.groupCode && $util.isInteger(message.groupCode.low) && $util.isInteger(message.groupCode.high)))
                            return "groupCode: integer|Long expected";
                    if (message.sig != null && message.hasOwnProperty("sig"))
                        if (!(message.sig && typeof message.sig.length === "number" || $util.isString(message.sig)))
                            return "sig: buffer expected";
                    if (message.msg != null && message.hasOwnProperty("msg"))
                        if (!$util.isString(message.msg))
                            return "msg: string expected";
                    if (message.groupId != null && message.hasOwnProperty("groupId"))
                        if (!$util.isInteger(message.groupId))
                            return "groupId: integer expected";
                    if (message.remark != null && message.hasOwnProperty("remark"))
                        if (!$util.isString(message.remark))
                            return "remark: string expected";
                    if (message.blacklist != null && message.hasOwnProperty("blacklist"))
                        if (typeof message.blacklist !== "boolean")
                            return "blacklist: boolean expected";
                    if (message.addFrdSNInfo != null && message.hasOwnProperty("addFrdSNInfo")) {
                        let error = $root.tencent.mobileim.structmsg.AddFrdSNInfo.verify(message.addFrdSNInfo);
                        if (error)
                            return "addFrdSNInfo." + error;
                    }
                    if (message.uint32ReqMsgType != null && message.hasOwnProperty("uint32ReqMsgType"))
                        if (!$util.isInteger(message.uint32ReqMsgType))
                            return "uint32ReqMsgType: integer expected";
                    return null;
                };

                /**
                 * Creates a SystemMsgActionInfo message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.SystemMsgActionInfo} SystemMsgActionInfo
                 */
                SystemMsgActionInfo.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.SystemMsgActionInfo)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.SystemMsgActionInfo();
                    switch (object.type) {
                    default:
                        if (typeof object.type === "number") {
                            message.type = object.type;
                            break;
                        }
                        break;
                    case "FRIEND_AGREE":
                    case 1:
                        message.type = 1;
                        break;
                    case "FRIEND_AGREE_AND_ADD":
                    case 2:
                        message.type = 2;
                        break;
                    case "FRIEND_REJECT":
                    case 3:
                        message.type = 3;
                        break;
                    case "FRIEND_IGNORE":
                    case 4:
                        message.type = 4;
                        break;
                    case "GROUP_AGREE":
                    case 11:
                        message.type = 11;
                        break;
                    case "GROUP_REJECT":
                    case 12:
                        message.type = 12;
                        break;
                    case "GROUP_REJECT_AND_BLACKLIST":
                    case 13:
                        message.type = 13;
                        break;
                    case "GROUP_IGNORE":
                    case 14:
                        message.type = 14;
                        break;
                    case "GROUP_DEL":
                    case 15:
                        message.type = 15;
                        break;
                    case "GROUP_FOLLOW":
                    case 16:
                        message.type = 16;
                        break;
                    }
                    if (object.groupCode != null)
                        if ($util.Long)
                            (message.groupCode = $util.Long.fromValue(object.groupCode)).unsigned = true;
                        else if (typeof object.groupCode === "string")
                            message.groupCode = parseInt(object.groupCode, 10);
                        else if (typeof object.groupCode === "number")
                            message.groupCode = object.groupCode;
                        else if (typeof object.groupCode === "object")
                            message.groupCode = new $util.LongBits(object.groupCode.low >>> 0, object.groupCode.high >>> 0).toNumber(true);
                    if (object.sig != null)
                        if (typeof object.sig === "string")
                            $util.base64.decode(object.sig, message.sig = $util.newBuffer($util.base64.length(object.sig)), 0);
                        else if (object.sig.length >= 0)
                            message.sig = object.sig;
                    if (object.msg != null)
                        message.msg = String(object.msg);
                    if (object.groupId != null)
                        message.groupId = object.groupId >>> 0;
                    if (object.remark != null)
                        message.remark = String(object.remark);
                    if (object.blacklist != null)
                        message.blacklist = Boolean(object.blacklist);
                    if (object.addFrdSNInfo != null) {
                        if (typeof object.addFrdSNInfo !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.SystemMsgActionInfo.addFrdSNInfo: object expected");
                        message.addFrdSNInfo = $root.tencent.mobileim.structmsg.AddFrdSNInfo.fromObject(object.addFrdSNInfo);
                    }
                    if (object.uint32ReqMsgType != null)
                        message.uint32ReqMsgType = object.uint32ReqMsgType >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a SystemMsgActionInfo message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.SystemMsgActionInfo} message SystemMsgActionInfo
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SystemMsgActionInfo.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.type = options.enums === String ? "FRIEND_AGREE" : 1;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.groupCode = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.groupCode = options.longs === String ? "0" : 0;
                        if (options.bytes === String)
                            object.sig = "";
                        else {
                            object.sig = [];
                            if (options.bytes !== Array)
                                object.sig = $util.newBuffer(object.sig);
                        }
                        object.msg = "";
                        object.groupId = 0;
                        object.remark = "";
                        object.blacklist = false;
                        object.addFrdSNInfo = null;
                        object.uint32ReqMsgType = 0;
                    }
                    if (message.type != null && message.hasOwnProperty("type"))
                        object.type = options.enums === String ? $root.tencent.mobileim.structmsg.SystemMsgActionType[message.type] === undefined ? message.type : $root.tencent.mobileim.structmsg.SystemMsgActionType[message.type] : message.type;
                    if (message.groupCode != null && message.hasOwnProperty("groupCode"))
                        if (typeof message.groupCode === "number")
                            object.groupCode = options.longs === String ? String(message.groupCode) : message.groupCode;
                        else
                            object.groupCode = options.longs === String ? $util.Long.prototype.toString.call(message.groupCode) : options.longs === Number ? new $util.LongBits(message.groupCode.low >>> 0, message.groupCode.high >>> 0).toNumber(true) : message.groupCode;
                    if (message.sig != null && message.hasOwnProperty("sig"))
                        object.sig = options.bytes === String ? $util.base64.encode(message.sig, 0, message.sig.length) : options.bytes === Array ? Array.prototype.slice.call(message.sig) : message.sig;
                    if (message.msg != null && message.hasOwnProperty("msg"))
                        object.msg = message.msg;
                    if (message.groupId != null && message.hasOwnProperty("groupId"))
                        object.groupId = message.groupId;
                    if (message.remark != null && message.hasOwnProperty("remark"))
                        object.remark = message.remark;
                    if (message.blacklist != null && message.hasOwnProperty("blacklist"))
                        object.blacklist = message.blacklist;
                    if (message.addFrdSNInfo != null && message.hasOwnProperty("addFrdSNInfo"))
                        object.addFrdSNInfo = $root.tencent.mobileim.structmsg.AddFrdSNInfo.toObject(message.addFrdSNInfo, options);
                    if (message.uint32ReqMsgType != null && message.hasOwnProperty("uint32ReqMsgType"))
                        object.uint32ReqMsgType = message.uint32ReqMsgType;
                    return object;
                };

                /**
                 * Converts this SystemMsgActionInfo to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SystemMsgActionInfo.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for SystemMsgActionInfo
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.SystemMsgActionInfo
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                SystemMsgActionInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.SystemMsgActionInfo";
                };

                return SystemMsgActionInfo;
            })();

            structmsg.SystemMsgAction = (function() {

                /**
                 * Properties of a SystemMsgAction.
                 * @memberof tencent.mobileim.structmsg
                 * @interface ISystemMsgAction
                 * @property {string|null} [name] SystemMsgAction name
                 * @property {string|null} [result] SystemMsgAction result
                 * @property {number|null} [action] SystemMsgAction action
                 * @property {tencent.mobileim.structmsg.ISystemMsgActionInfo|null} [actionInfo] SystemMsgAction actionInfo
                 * @property {string|null} [detailName] SystemMsgAction detailName
                 */

                /**
                 * Constructs a new SystemMsgAction.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a SystemMsgAction.
                 * @implements ISystemMsgAction
                 * @constructor
                 * @param {tencent.mobileim.structmsg.ISystemMsgAction=} [properties] Properties to set
                 */
                function SystemMsgAction(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * SystemMsgAction name.
                 * @member {string} name
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @instance
                 */
                SystemMsgAction.prototype.name = "";

                /**
                 * SystemMsgAction result.
                 * @member {string} result
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @instance
                 */
                SystemMsgAction.prototype.result = "";

                /**
                 * SystemMsgAction action.
                 * @member {number} action
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @instance
                 */
                SystemMsgAction.prototype.action = 0;

                /**
                 * SystemMsgAction actionInfo.
                 * @member {tencent.mobileim.structmsg.ISystemMsgActionInfo|null|undefined} actionInfo
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @instance
                 */
                SystemMsgAction.prototype.actionInfo = null;

                /**
                 * SystemMsgAction detailName.
                 * @member {string} detailName
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @instance
                 */
                SystemMsgAction.prototype.detailName = "";

                /**
                 * Creates a new SystemMsgAction instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.ISystemMsgAction=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.SystemMsgAction} SystemMsgAction instance
                 */
                SystemMsgAction.create = function create(properties) {
                    return new SystemMsgAction(properties);
                };

                /**
                 * Encodes the specified SystemMsgAction message. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsgAction.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.ISystemMsgAction} message SystemMsgAction message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SystemMsgAction.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
                    if (message.result != null && Object.hasOwnProperty.call(message, "result"))
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.result);
                    if (message.action != null && Object.hasOwnProperty.call(message, "action"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.action);
                    if (message.actionInfo != null && Object.hasOwnProperty.call(message, "actionInfo"))
                        $root.tencent.mobileim.structmsg.SystemMsgActionInfo.encode(message.actionInfo, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
                    if (message.detailName != null && Object.hasOwnProperty.call(message, "detailName"))
                        writer.uint32(/* id 5, wireType 2 =*/42).string(message.detailName);
                    return writer;
                };

                /**
                 * Encodes the specified SystemMsgAction message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsgAction.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.ISystemMsgAction} message SystemMsgAction message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SystemMsgAction.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a SystemMsgAction message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.SystemMsgAction} SystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SystemMsgAction.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.SystemMsgAction();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.name = reader.string();
                                break;
                            }
                        case 2: {
                                message.result = reader.string();
                                break;
                            }
                        case 3: {
                                message.action = reader.uint32();
                                break;
                            }
                        case 4: {
                                message.actionInfo = $root.tencent.mobileim.structmsg.SystemMsgActionInfo.decode(reader, reader.uint32());
                                break;
                            }
                        case 5: {
                                message.detailName = reader.string();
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
                 * Decodes a SystemMsgAction message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.SystemMsgAction} SystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SystemMsgAction.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a SystemMsgAction message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SystemMsgAction.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.name != null && message.hasOwnProperty("name"))
                        if (!$util.isString(message.name))
                            return "name: string expected";
                    if (message.result != null && message.hasOwnProperty("result"))
                        if (!$util.isString(message.result))
                            return "result: string expected";
                    if (message.action != null && message.hasOwnProperty("action"))
                        if (!$util.isInteger(message.action))
                            return "action: integer expected";
                    if (message.actionInfo != null && message.hasOwnProperty("actionInfo")) {
                        let error = $root.tencent.mobileim.structmsg.SystemMsgActionInfo.verify(message.actionInfo);
                        if (error)
                            return "actionInfo." + error;
                    }
                    if (message.detailName != null && message.hasOwnProperty("detailName"))
                        if (!$util.isString(message.detailName))
                            return "detailName: string expected";
                    return null;
                };

                /**
                 * Creates a SystemMsgAction message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.SystemMsgAction} SystemMsgAction
                 */
                SystemMsgAction.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.SystemMsgAction)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.SystemMsgAction();
                    if (object.name != null)
                        message.name = String(object.name);
                    if (object.result != null)
                        message.result = String(object.result);
                    if (object.action != null)
                        message.action = object.action >>> 0;
                    if (object.actionInfo != null) {
                        if (typeof object.actionInfo !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.SystemMsgAction.actionInfo: object expected");
                        message.actionInfo = $root.tencent.mobileim.structmsg.SystemMsgActionInfo.fromObject(object.actionInfo);
                    }
                    if (object.detailName != null)
                        message.detailName = String(object.detailName);
                    return message;
                };

                /**
                 * Creates a plain object from a SystemMsgAction message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.SystemMsgAction} message SystemMsgAction
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SystemMsgAction.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.name = "";
                        object.result = "";
                        object.action = 0;
                        object.actionInfo = null;
                        object.detailName = "";
                    }
                    if (message.name != null && message.hasOwnProperty("name"))
                        object.name = message.name;
                    if (message.result != null && message.hasOwnProperty("result"))
                        object.result = message.result;
                    if (message.action != null && message.hasOwnProperty("action"))
                        object.action = message.action;
                    if (message.actionInfo != null && message.hasOwnProperty("actionInfo"))
                        object.actionInfo = $root.tencent.mobileim.structmsg.SystemMsgActionInfo.toObject(message.actionInfo, options);
                    if (message.detailName != null && message.hasOwnProperty("detailName"))
                        object.detailName = message.detailName;
                    return object;
                };

                /**
                 * Converts this SystemMsgAction to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SystemMsgAction.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for SystemMsgAction
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.SystemMsgAction
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                SystemMsgAction.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.SystemMsgAction";
                };

                return SystemMsgAction;
            })();

            /**
             * CheckType enum.
             * @name tencent.mobileim.structmsg.CheckType
             * @enum {number}
             * @property {number} Check_Default=1 Check_Default value
             * @property {number} Check_Friend=2 Check_Friend value
             * @property {number} Check_Group=3 Check_Group value
             * @property {number} Check_Both=4 Check_Both value
             */
            structmsg.CheckType = (function() {
                const valuesById = {}, values = Object.create(valuesById);
                values[valuesById[1] = "Check_Default"] = 1;
                values[valuesById[2] = "Check_Friend"] = 2;
                values[valuesById[3] = "Check_Group"] = 3;
                values[valuesById[4] = "Check_Both"] = 4;
                return values;
            })();

            /**
             * StructMsgType enum.
             * @name tencent.mobileim.structmsg.StructMsgType
             * @enum {number}
             * @property {number} SYSTEM_MSG_Friend=1 SYSTEM_MSG_Friend value
             * @property {number} SYSTEM_MSG_GROUP=2 SYSTEM_MSG_GROUP value
             */
            structmsg.StructMsgType = (function() {
                const valuesById = {}, values = Object.create(valuesById);
                values[valuesById[1] = "SYSTEM_MSG_Friend"] = 1;
                values[valuesById[2] = "SYSTEM_MSG_GROUP"] = 2;
                return values;
            })();

            structmsg.StructMsg = (function() {

                /**
                 * Properties of a StructMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IStructMsg
                 * @property {number|null} [version] StructMsg version
                 * @property {tencent.mobileim.structmsg.StructMsgType|null} [msgType] StructMsg msgType
                 * @property {number|Long|null} [msgSeq] StructMsg msgSeq
                 * @property {number|Long|null} [msgTime] StructMsg msgTime
                 * @property {number|Long|null} [reqUin] StructMsg reqUin
                 * @property {number|null} [uint32UnreadFlag] StructMsg uint32UnreadFlag
                 * @property {tencent.mobileim.structmsg.ISystemMsg|null} [msg] StructMsg msg
                 */

                /**
                 * Constructs a new StructMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a StructMsg.
                 * @implements IStructMsg
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IStructMsg=} [properties] Properties to set
                 */
                function StructMsg(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * StructMsg version.
                 * @member {number} version
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @instance
                 */
                StructMsg.prototype.version = 0;

                /**
                 * StructMsg msgType.
                 * @member {tencent.mobileim.structmsg.StructMsgType} msgType
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @instance
                 */
                StructMsg.prototype.msgType = 1;

                /**
                 * StructMsg msgSeq.
                 * @member {number|Long} msgSeq
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @instance
                 */
                StructMsg.prototype.msgSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * StructMsg msgTime.
                 * @member {number|Long} msgTime
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @instance
                 */
                StructMsg.prototype.msgTime = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * StructMsg reqUin.
                 * @member {number|Long} reqUin
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @instance
                 */
                StructMsg.prototype.reqUin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * StructMsg uint32UnreadFlag.
                 * @member {number} uint32UnreadFlag
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @instance
                 */
                StructMsg.prototype.uint32UnreadFlag = 0;

                /**
                 * StructMsg msg.
                 * @member {tencent.mobileim.structmsg.ISystemMsg|null|undefined} msg
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @instance
                 */
                StructMsg.prototype.msg = null;

                /**
                 * Creates a new StructMsg instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IStructMsg=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.StructMsg} StructMsg instance
                 */
                StructMsg.create = function create(properties) {
                    return new StructMsg(properties);
                };

                /**
                 * Encodes the specified StructMsg message. Does not implicitly {@link tencent.mobileim.structmsg.StructMsg.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IStructMsg} message StructMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                StructMsg.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.version);
                    if (message.msgType != null && Object.hasOwnProperty.call(message, "msgType"))
                        writer.uint32(/* id 2, wireType 0 =*/16).int32(message.msgType);
                    if (message.msgSeq != null && Object.hasOwnProperty.call(message, "msgSeq"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.msgSeq);
                    if (message.msgTime != null && Object.hasOwnProperty.call(message, "msgTime"))
                        writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.msgTime);
                    if (message.reqUin != null && Object.hasOwnProperty.call(message, "reqUin"))
                        writer.uint32(/* id 5, wireType 0 =*/40).uint64(message.reqUin);
                    if (message.uint32UnreadFlag != null && Object.hasOwnProperty.call(message, "uint32UnreadFlag"))
                        writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.uint32UnreadFlag);
                    if (message.msg != null && Object.hasOwnProperty.call(message, "msg"))
                        $root.tencent.mobileim.structmsg.SystemMsg.encode(message.msg, writer.uint32(/* id 50, wireType 2 =*/402).fork()).ldelim();
                    return writer;
                };

                /**
                 * Encodes the specified StructMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.StructMsg.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IStructMsg} message StructMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                StructMsg.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a StructMsg message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.StructMsg} StructMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                StructMsg.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.StructMsg();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.version = reader.uint32();
                                break;
                            }
                        case 2: {
                                message.msgType = reader.int32();
                                break;
                            }
                        case 3: {
                                message.msgSeq = reader.uint64();
                                break;
                            }
                        case 4: {
                                message.msgTime = reader.uint64();
                                break;
                            }
                        case 5: {
                                message.reqUin = reader.uint64();
                                break;
                            }
                        case 6: {
                                message.uint32UnreadFlag = reader.uint32();
                                break;
                            }
                        case 50: {
                                message.msg = $root.tencent.mobileim.structmsg.SystemMsg.decode(reader, reader.uint32());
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
                 * Decodes a StructMsg message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.StructMsg} StructMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                StructMsg.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a StructMsg message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                StructMsg.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.version != null && message.hasOwnProperty("version"))
                        if (!$util.isInteger(message.version))
                            return "version: integer expected";
                    if (message.msgType != null && message.hasOwnProperty("msgType"))
                        switch (message.msgType) {
                        default:
                            return "msgType: enum value expected";
                        case 1:
                        case 2:
                            break;
                        }
                    if (message.msgSeq != null && message.hasOwnProperty("msgSeq"))
                        if (!$util.isInteger(message.msgSeq) && !(message.msgSeq && $util.isInteger(message.msgSeq.low) && $util.isInteger(message.msgSeq.high)))
                            return "msgSeq: integer|Long expected";
                    if (message.msgTime != null && message.hasOwnProperty("msgTime"))
                        if (!$util.isInteger(message.msgTime) && !(message.msgTime && $util.isInteger(message.msgTime.low) && $util.isInteger(message.msgTime.high)))
                            return "msgTime: integer|Long expected";
                    if (message.reqUin != null && message.hasOwnProperty("reqUin"))
                        if (!$util.isInteger(message.reqUin) && !(message.reqUin && $util.isInteger(message.reqUin.low) && $util.isInteger(message.reqUin.high)))
                            return "reqUin: integer|Long expected";
                    if (message.uint32UnreadFlag != null && message.hasOwnProperty("uint32UnreadFlag"))
                        if (!$util.isInteger(message.uint32UnreadFlag))
                            return "uint32UnreadFlag: integer expected";
                    if (message.msg != null && message.hasOwnProperty("msg")) {
                        let error = $root.tencent.mobileim.structmsg.SystemMsg.verify(message.msg);
                        if (error)
                            return "msg." + error;
                    }
                    return null;
                };

                /**
                 * Creates a StructMsg message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.StructMsg} StructMsg
                 */
                StructMsg.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.StructMsg)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.StructMsg();
                    if (object.version != null)
                        message.version = object.version >>> 0;
                    switch (object.msgType) {
                    default:
                        if (typeof object.msgType === "number") {
                            message.msgType = object.msgType;
                            break;
                        }
                        break;
                    case "SYSTEM_MSG_Friend":
                    case 1:
                        message.msgType = 1;
                        break;
                    case "SYSTEM_MSG_GROUP":
                    case 2:
                        message.msgType = 2;
                        break;
                    }
                    if (object.msgSeq != null)
                        if ($util.Long)
                            (message.msgSeq = $util.Long.fromValue(object.msgSeq)).unsigned = true;
                        else if (typeof object.msgSeq === "string")
                            message.msgSeq = parseInt(object.msgSeq, 10);
                        else if (typeof object.msgSeq === "number")
                            message.msgSeq = object.msgSeq;
                        else if (typeof object.msgSeq === "object")
                            message.msgSeq = new $util.LongBits(object.msgSeq.low >>> 0, object.msgSeq.high >>> 0).toNumber(true);
                    if (object.msgTime != null)
                        if ($util.Long)
                            (message.msgTime = $util.Long.fromValue(object.msgTime)).unsigned = true;
                        else if (typeof object.msgTime === "string")
                            message.msgTime = parseInt(object.msgTime, 10);
                        else if (typeof object.msgTime === "number")
                            message.msgTime = object.msgTime;
                        else if (typeof object.msgTime === "object")
                            message.msgTime = new $util.LongBits(object.msgTime.low >>> 0, object.msgTime.high >>> 0).toNumber(true);
                    if (object.reqUin != null)
                        if ($util.Long)
                            (message.reqUin = $util.Long.fromValue(object.reqUin)).unsigned = true;
                        else if (typeof object.reqUin === "string")
                            message.reqUin = parseInt(object.reqUin, 10);
                        else if (typeof object.reqUin === "number")
                            message.reqUin = object.reqUin;
                        else if (typeof object.reqUin === "object")
                            message.reqUin = new $util.LongBits(object.reqUin.low >>> 0, object.reqUin.high >>> 0).toNumber(true);
                    if (object.uint32UnreadFlag != null)
                        message.uint32UnreadFlag = object.uint32UnreadFlag >>> 0;
                    if (object.msg != null) {
                        if (typeof object.msg !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.StructMsg.msg: object expected");
                        message.msg = $root.tencent.mobileim.structmsg.SystemMsg.fromObject(object.msg);
                    }
                    return message;
                };

                /**
                 * Creates a plain object from a StructMsg message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.StructMsg} message StructMsg
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                StructMsg.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.version = 0;
                        object.msgType = options.enums === String ? "SYSTEM_MSG_Friend" : 1;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.msgSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.msgSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.msgTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.msgTime = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.reqUin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.reqUin = options.longs === String ? "0" : 0;
                        object.uint32UnreadFlag = 0;
                        object.msg = null;
                    }
                    if (message.version != null && message.hasOwnProperty("version"))
                        object.version = message.version;
                    if (message.msgType != null && message.hasOwnProperty("msgType"))
                        object.msgType = options.enums === String ? $root.tencent.mobileim.structmsg.StructMsgType[message.msgType] === undefined ? message.msgType : $root.tencent.mobileim.structmsg.StructMsgType[message.msgType] : message.msgType;
                    if (message.msgSeq != null && message.hasOwnProperty("msgSeq"))
                        if (typeof message.msgSeq === "number")
                            object.msgSeq = options.longs === String ? String(message.msgSeq) : message.msgSeq;
                        else
                            object.msgSeq = options.longs === String ? $util.Long.prototype.toString.call(message.msgSeq) : options.longs === Number ? new $util.LongBits(message.msgSeq.low >>> 0, message.msgSeq.high >>> 0).toNumber(true) : message.msgSeq;
                    if (message.msgTime != null && message.hasOwnProperty("msgTime"))
                        if (typeof message.msgTime === "number")
                            object.msgTime = options.longs === String ? String(message.msgTime) : message.msgTime;
                        else
                            object.msgTime = options.longs === String ? $util.Long.prototype.toString.call(message.msgTime) : options.longs === Number ? new $util.LongBits(message.msgTime.low >>> 0, message.msgTime.high >>> 0).toNumber(true) : message.msgTime;
                    if (message.reqUin != null && message.hasOwnProperty("reqUin"))
                        if (typeof message.reqUin === "number")
                            object.reqUin = options.longs === String ? String(message.reqUin) : message.reqUin;
                        else
                            object.reqUin = options.longs === String ? $util.Long.prototype.toString.call(message.reqUin) : options.longs === Number ? new $util.LongBits(message.reqUin.low >>> 0, message.reqUin.high >>> 0).toNumber(true) : message.reqUin;
                    if (message.uint32UnreadFlag != null && message.hasOwnProperty("uint32UnreadFlag"))
                        object.uint32UnreadFlag = message.uint32UnreadFlag;
                    if (message.msg != null && message.hasOwnProperty("msg"))
                        object.msg = $root.tencent.mobileim.structmsg.SystemMsg.toObject(message.msg, options);
                    return object;
                };

                /**
                 * Converts this StructMsg to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                StructMsg.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for StructMsg
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.StructMsg
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                StructMsg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.StructMsg";
                };

                return StructMsg;
            })();

            structmsg.FriendInfo = (function() {

                /**
                 * Properties of a FriendInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IFriendInfo
                 * @property {string|null} [msgJointFriend] FriendInfo msgJointFriend
                 * @property {string|null} [msgBlacklist] FriendInfo msgBlacklist
                 */

                /**
                 * Constructs a new FriendInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a FriendInfo.
                 * @implements IFriendInfo
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IFriendInfo=} [properties] Properties to set
                 */
                function FriendInfo(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * FriendInfo msgJointFriend.
                 * @member {string} msgJointFriend
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @instance
                 */
                FriendInfo.prototype.msgJointFriend = "";

                /**
                 * FriendInfo msgBlacklist.
                 * @member {string} msgBlacklist
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @instance
                 */
                FriendInfo.prototype.msgBlacklist = "";

                /**
                 * Creates a new FriendInfo instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IFriendInfo=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.FriendInfo} FriendInfo instance
                 */
                FriendInfo.create = function create(properties) {
                    return new FriendInfo(properties);
                };

                /**
                 * Encodes the specified FriendInfo message. Does not implicitly {@link tencent.mobileim.structmsg.FriendInfo.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IFriendInfo} message FriendInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                FriendInfo.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.msgJointFriend != null && Object.hasOwnProperty.call(message, "msgJointFriend"))
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.msgJointFriend);
                    if (message.msgBlacklist != null && Object.hasOwnProperty.call(message, "msgBlacklist"))
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.msgBlacklist);
                    return writer;
                };

                /**
                 * Encodes the specified FriendInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.FriendInfo.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IFriendInfo} message FriendInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                FriendInfo.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a FriendInfo message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.FriendInfo} FriendInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                FriendInfo.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.FriendInfo();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.msgJointFriend = reader.string();
                                break;
                            }
                        case 2: {
                                message.msgBlacklist = reader.string();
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
                 * Decodes a FriendInfo message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.FriendInfo} FriendInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                FriendInfo.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a FriendInfo message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                FriendInfo.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.msgJointFriend != null && message.hasOwnProperty("msgJointFriend"))
                        if (!$util.isString(message.msgJointFriend))
                            return "msgJointFriend: string expected";
                    if (message.msgBlacklist != null && message.hasOwnProperty("msgBlacklist"))
                        if (!$util.isString(message.msgBlacklist))
                            return "msgBlacklist: string expected";
                    return null;
                };

                /**
                 * Creates a FriendInfo message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.FriendInfo} FriendInfo
                 */
                FriendInfo.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.FriendInfo)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.FriendInfo();
                    if (object.msgJointFriend != null)
                        message.msgJointFriend = String(object.msgJointFriend);
                    if (object.msgBlacklist != null)
                        message.msgBlacklist = String(object.msgBlacklist);
                    return message;
                };

                /**
                 * Creates a plain object from a FriendInfo message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.FriendInfo} message FriendInfo
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                FriendInfo.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.msgJointFriend = "";
                        object.msgBlacklist = "";
                    }
                    if (message.msgJointFriend != null && message.hasOwnProperty("msgJointFriend"))
                        object.msgJointFriend = message.msgJointFriend;
                    if (message.msgBlacklist != null && message.hasOwnProperty("msgBlacklist"))
                        object.msgBlacklist = message.msgBlacklist;
                    return object;
                };

                /**
                 * Converts this FriendInfo to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                FriendInfo.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for FriendInfo
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.FriendInfo
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                FriendInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.FriendInfo";
                };

                return FriendInfo;
            })();

            structmsg.GroupInfo = (function() {

                /**
                 * Properties of a GroupInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IGroupInfo
                 * @property {number|null} [groupAuthType] GroupInfo groupAuthType
                 * @property {number|null} [displayAction] GroupInfo displayAction
                 * @property {string|null} [msgAlert] GroupInfo msgAlert
                 * @property {string|null} [msgDetailAlert] GroupInfo msgDetailAlert
                 * @property {string|null} [msgOtherAdminDone] GroupInfo msgOtherAdminDone
                 * @property {number|null} [uint32AppPrivilegeFlag] GroupInfo uint32AppPrivilegeFlag
                 */

                /**
                 * Constructs a new GroupInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a GroupInfo.
                 * @implements IGroupInfo
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IGroupInfo=} [properties] Properties to set
                 */
                function GroupInfo(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * GroupInfo groupAuthType.
                 * @member {number} groupAuthType
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @instance
                 */
                GroupInfo.prototype.groupAuthType = 0;

                /**
                 * GroupInfo displayAction.
                 * @member {number} displayAction
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @instance
                 */
                GroupInfo.prototype.displayAction = 0;

                /**
                 * GroupInfo msgAlert.
                 * @member {string} msgAlert
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @instance
                 */
                GroupInfo.prototype.msgAlert = "";

                /**
                 * GroupInfo msgDetailAlert.
                 * @member {string} msgDetailAlert
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @instance
                 */
                GroupInfo.prototype.msgDetailAlert = "";

                /**
                 * GroupInfo msgOtherAdminDone.
                 * @member {string} msgOtherAdminDone
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @instance
                 */
                GroupInfo.prototype.msgOtherAdminDone = "";

                /**
                 * GroupInfo uint32AppPrivilegeFlag.
                 * @member {number} uint32AppPrivilegeFlag
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @instance
                 */
                GroupInfo.prototype.uint32AppPrivilegeFlag = 0;

                /**
                 * Creates a new GroupInfo instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IGroupInfo=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.GroupInfo} GroupInfo instance
                 */
                GroupInfo.create = function create(properties) {
                    return new GroupInfo(properties);
                };

                /**
                 * Encodes the specified GroupInfo message. Does not implicitly {@link tencent.mobileim.structmsg.GroupInfo.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IGroupInfo} message GroupInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                GroupInfo.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.groupAuthType != null && Object.hasOwnProperty.call(message, "groupAuthType"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.groupAuthType);
                    if (message.displayAction != null && Object.hasOwnProperty.call(message, "displayAction"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.displayAction);
                    if (message.msgAlert != null && Object.hasOwnProperty.call(message, "msgAlert"))
                        writer.uint32(/* id 3, wireType 2 =*/26).string(message.msgAlert);
                    if (message.msgDetailAlert != null && Object.hasOwnProperty.call(message, "msgDetailAlert"))
                        writer.uint32(/* id 4, wireType 2 =*/34).string(message.msgDetailAlert);
                    if (message.msgOtherAdminDone != null && Object.hasOwnProperty.call(message, "msgOtherAdminDone"))
                        writer.uint32(/* id 5, wireType 2 =*/42).string(message.msgOtherAdminDone);
                    if (message.uint32AppPrivilegeFlag != null && Object.hasOwnProperty.call(message, "uint32AppPrivilegeFlag"))
                        writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.uint32AppPrivilegeFlag);
                    return writer;
                };

                /**
                 * Encodes the specified GroupInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.GroupInfo.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IGroupInfo} message GroupInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                GroupInfo.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a GroupInfo message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.GroupInfo} GroupInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                GroupInfo.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.GroupInfo();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.groupAuthType = reader.uint32();
                                break;
                            }
                        case 2: {
                                message.displayAction = reader.uint32();
                                break;
                            }
                        case 3: {
                                message.msgAlert = reader.string();
                                break;
                            }
                        case 4: {
                                message.msgDetailAlert = reader.string();
                                break;
                            }
                        case 5: {
                                message.msgOtherAdminDone = reader.string();
                                break;
                            }
                        case 6: {
                                message.uint32AppPrivilegeFlag = reader.uint32();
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
                 * Decodes a GroupInfo message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.GroupInfo} GroupInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                GroupInfo.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a GroupInfo message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                GroupInfo.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.groupAuthType != null && message.hasOwnProperty("groupAuthType"))
                        if (!$util.isInteger(message.groupAuthType))
                            return "groupAuthType: integer expected";
                    if (message.displayAction != null && message.hasOwnProperty("displayAction"))
                        if (!$util.isInteger(message.displayAction))
                            return "displayAction: integer expected";
                    if (message.msgAlert != null && message.hasOwnProperty("msgAlert"))
                        if (!$util.isString(message.msgAlert))
                            return "msgAlert: string expected";
                    if (message.msgDetailAlert != null && message.hasOwnProperty("msgDetailAlert"))
                        if (!$util.isString(message.msgDetailAlert))
                            return "msgDetailAlert: string expected";
                    if (message.msgOtherAdminDone != null && message.hasOwnProperty("msgOtherAdminDone"))
                        if (!$util.isString(message.msgOtherAdminDone))
                            return "msgOtherAdminDone: string expected";
                    if (message.uint32AppPrivilegeFlag != null && message.hasOwnProperty("uint32AppPrivilegeFlag"))
                        if (!$util.isInteger(message.uint32AppPrivilegeFlag))
                            return "uint32AppPrivilegeFlag: integer expected";
                    return null;
                };

                /**
                 * Creates a GroupInfo message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.GroupInfo} GroupInfo
                 */
                GroupInfo.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.GroupInfo)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.GroupInfo();
                    if (object.groupAuthType != null)
                        message.groupAuthType = object.groupAuthType >>> 0;
                    if (object.displayAction != null)
                        message.displayAction = object.displayAction >>> 0;
                    if (object.msgAlert != null)
                        message.msgAlert = String(object.msgAlert);
                    if (object.msgDetailAlert != null)
                        message.msgDetailAlert = String(object.msgDetailAlert);
                    if (object.msgOtherAdminDone != null)
                        message.msgOtherAdminDone = String(object.msgOtherAdminDone);
                    if (object.uint32AppPrivilegeFlag != null)
                        message.uint32AppPrivilegeFlag = object.uint32AppPrivilegeFlag >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a GroupInfo message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.GroupInfo} message GroupInfo
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                GroupInfo.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.groupAuthType = 0;
                        object.displayAction = 0;
                        object.msgAlert = "";
                        object.msgDetailAlert = "";
                        object.msgOtherAdminDone = "";
                        object.uint32AppPrivilegeFlag = 0;
                    }
                    if (message.groupAuthType != null && message.hasOwnProperty("groupAuthType"))
                        object.groupAuthType = message.groupAuthType;
                    if (message.displayAction != null && message.hasOwnProperty("displayAction"))
                        object.displayAction = message.displayAction;
                    if (message.msgAlert != null && message.hasOwnProperty("msgAlert"))
                        object.msgAlert = message.msgAlert;
                    if (message.msgDetailAlert != null && message.hasOwnProperty("msgDetailAlert"))
                        object.msgDetailAlert = message.msgDetailAlert;
                    if (message.msgOtherAdminDone != null && message.hasOwnProperty("msgOtherAdminDone"))
                        object.msgOtherAdminDone = message.msgOtherAdminDone;
                    if (message.uint32AppPrivilegeFlag != null && message.hasOwnProperty("uint32AppPrivilegeFlag"))
                        object.uint32AppPrivilegeFlag = message.uint32AppPrivilegeFlag;
                    return object;
                };

                /**
                 * Converts this GroupInfo to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                GroupInfo.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for GroupInfo
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.GroupInfo
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                GroupInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.GroupInfo";
                };

                return GroupInfo;
            })();

            structmsg.MsgInviteExt = (function() {

                /**
                 * Properties of a MsgInviteExt.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IMsgInviteExt
                 * @property {number|null} [uint32SrcType] MsgInviteExt uint32SrcType
                 * @property {number|Long|null} [uint64SrcCode] MsgInviteExt uint64SrcCode
                 * @property {number|null} [uint32WaitState] MsgInviteExt uint32WaitState
                 */

                /**
                 * Constructs a new MsgInviteExt.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a MsgInviteExt.
                 * @implements IMsgInviteExt
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IMsgInviteExt=} [properties] Properties to set
                 */
                function MsgInviteExt(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * MsgInviteExt uint32SrcType.
                 * @member {number} uint32SrcType
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @instance
                 */
                MsgInviteExt.prototype.uint32SrcType = 0;

                /**
                 * MsgInviteExt uint64SrcCode.
                 * @member {number|Long} uint64SrcCode
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @instance
                 */
                MsgInviteExt.prototype.uint64SrcCode = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * MsgInviteExt uint32WaitState.
                 * @member {number} uint32WaitState
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @instance
                 */
                MsgInviteExt.prototype.uint32WaitState = 0;

                /**
                 * Creates a new MsgInviteExt instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @static
                 * @param {tencent.mobileim.structmsg.IMsgInviteExt=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.MsgInviteExt} MsgInviteExt instance
                 */
                MsgInviteExt.create = function create(properties) {
                    return new MsgInviteExt(properties);
                };

                /**
                 * Encodes the specified MsgInviteExt message. Does not implicitly {@link tencent.mobileim.structmsg.MsgInviteExt.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @static
                 * @param {tencent.mobileim.structmsg.IMsgInviteExt} message MsgInviteExt message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                MsgInviteExt.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.uint32SrcType != null && Object.hasOwnProperty.call(message, "uint32SrcType"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.uint32SrcType);
                    if (message.uint64SrcCode != null && Object.hasOwnProperty.call(message, "uint64SrcCode"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.uint64SrcCode);
                    if (message.uint32WaitState != null && Object.hasOwnProperty.call(message, "uint32WaitState"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.uint32WaitState);
                    return writer;
                };

                /**
                 * Encodes the specified MsgInviteExt message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.MsgInviteExt.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @static
                 * @param {tencent.mobileim.structmsg.IMsgInviteExt} message MsgInviteExt message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                MsgInviteExt.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a MsgInviteExt message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.MsgInviteExt} MsgInviteExt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                MsgInviteExt.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.MsgInviteExt();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.uint32SrcType = reader.uint32();
                                break;
                            }
                        case 2: {
                                message.uint64SrcCode = reader.uint64();
                                break;
                            }
                        case 3: {
                                message.uint32WaitState = reader.uint32();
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
                 * Decodes a MsgInviteExt message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.MsgInviteExt} MsgInviteExt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                MsgInviteExt.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a MsgInviteExt message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                MsgInviteExt.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.uint32SrcType != null && message.hasOwnProperty("uint32SrcType"))
                        if (!$util.isInteger(message.uint32SrcType))
                            return "uint32SrcType: integer expected";
                    if (message.uint64SrcCode != null && message.hasOwnProperty("uint64SrcCode"))
                        if (!$util.isInteger(message.uint64SrcCode) && !(message.uint64SrcCode && $util.isInteger(message.uint64SrcCode.low) && $util.isInteger(message.uint64SrcCode.high)))
                            return "uint64SrcCode: integer|Long expected";
                    if (message.uint32WaitState != null && message.hasOwnProperty("uint32WaitState"))
                        if (!$util.isInteger(message.uint32WaitState))
                            return "uint32WaitState: integer expected";
                    return null;
                };

                /**
                 * Creates a MsgInviteExt message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.MsgInviteExt} MsgInviteExt
                 */
                MsgInviteExt.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.MsgInviteExt)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.MsgInviteExt();
                    if (object.uint32SrcType != null)
                        message.uint32SrcType = object.uint32SrcType >>> 0;
                    if (object.uint64SrcCode != null)
                        if ($util.Long)
                            (message.uint64SrcCode = $util.Long.fromValue(object.uint64SrcCode)).unsigned = true;
                        else if (typeof object.uint64SrcCode === "string")
                            message.uint64SrcCode = parseInt(object.uint64SrcCode, 10);
                        else if (typeof object.uint64SrcCode === "number")
                            message.uint64SrcCode = object.uint64SrcCode;
                        else if (typeof object.uint64SrcCode === "object")
                            message.uint64SrcCode = new $util.LongBits(object.uint64SrcCode.low >>> 0, object.uint64SrcCode.high >>> 0).toNumber(true);
                    if (object.uint32WaitState != null)
                        message.uint32WaitState = object.uint32WaitState >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a MsgInviteExt message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @static
                 * @param {tencent.mobileim.structmsg.MsgInviteExt} message MsgInviteExt
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                MsgInviteExt.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.uint32SrcType = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.uint64SrcCode = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.uint64SrcCode = options.longs === String ? "0" : 0;
                        object.uint32WaitState = 0;
                    }
                    if (message.uint32SrcType != null && message.hasOwnProperty("uint32SrcType"))
                        object.uint32SrcType = message.uint32SrcType;
                    if (message.uint64SrcCode != null && message.hasOwnProperty("uint64SrcCode"))
                        if (typeof message.uint64SrcCode === "number")
                            object.uint64SrcCode = options.longs === String ? String(message.uint64SrcCode) : message.uint64SrcCode;
                        else
                            object.uint64SrcCode = options.longs === String ? $util.Long.prototype.toString.call(message.uint64SrcCode) : options.longs === Number ? new $util.LongBits(message.uint64SrcCode.low >>> 0, message.uint64SrcCode.high >>> 0).toNumber(true) : message.uint64SrcCode;
                    if (message.uint32WaitState != null && message.hasOwnProperty("uint32WaitState"))
                        object.uint32WaitState = message.uint32WaitState;
                    return object;
                };

                /**
                 * Converts this MsgInviteExt to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                MsgInviteExt.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for MsgInviteExt
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.MsgInviteExt
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                MsgInviteExt.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.MsgInviteExt";
                };

                return MsgInviteExt;
            })();

            structmsg.MsgPayGroupExt = (function() {

                /**
                 * Properties of a MsgPayGroupExt.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IMsgPayGroupExt
                 * @property {number|Long|null} [uint64JoinGrpTime] MsgPayGroupExt uint64JoinGrpTime
                 * @property {number|Long|null} [uint64QuitGrpTime] MsgPayGroupExt uint64QuitGrpTime
                 */

                /**
                 * Constructs a new MsgPayGroupExt.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a MsgPayGroupExt.
                 * @implements IMsgPayGroupExt
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IMsgPayGroupExt=} [properties] Properties to set
                 */
                function MsgPayGroupExt(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * MsgPayGroupExt uint64JoinGrpTime.
                 * @member {number|Long} uint64JoinGrpTime
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @instance
                 */
                MsgPayGroupExt.prototype.uint64JoinGrpTime = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * MsgPayGroupExt uint64QuitGrpTime.
                 * @member {number|Long} uint64QuitGrpTime
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @instance
                 */
                MsgPayGroupExt.prototype.uint64QuitGrpTime = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * Creates a new MsgPayGroupExt instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @static
                 * @param {tencent.mobileim.structmsg.IMsgPayGroupExt=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.MsgPayGroupExt} MsgPayGroupExt instance
                 */
                MsgPayGroupExt.create = function create(properties) {
                    return new MsgPayGroupExt(properties);
                };

                /**
                 * Encodes the specified MsgPayGroupExt message. Does not implicitly {@link tencent.mobileim.structmsg.MsgPayGroupExt.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @static
                 * @param {tencent.mobileim.structmsg.IMsgPayGroupExt} message MsgPayGroupExt message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                MsgPayGroupExt.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.uint64JoinGrpTime != null && Object.hasOwnProperty.call(message, "uint64JoinGrpTime"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.uint64JoinGrpTime);
                    if (message.uint64QuitGrpTime != null && Object.hasOwnProperty.call(message, "uint64QuitGrpTime"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.uint64QuitGrpTime);
                    return writer;
                };

                /**
                 * Encodes the specified MsgPayGroupExt message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.MsgPayGroupExt.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @static
                 * @param {tencent.mobileim.structmsg.IMsgPayGroupExt} message MsgPayGroupExt message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                MsgPayGroupExt.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a MsgPayGroupExt message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.MsgPayGroupExt} MsgPayGroupExt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                MsgPayGroupExt.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.MsgPayGroupExt();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.uint64JoinGrpTime = reader.uint64();
                                break;
                            }
                        case 2: {
                                message.uint64QuitGrpTime = reader.uint64();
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
                 * Decodes a MsgPayGroupExt message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.MsgPayGroupExt} MsgPayGroupExt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                MsgPayGroupExt.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a MsgPayGroupExt message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                MsgPayGroupExt.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.uint64JoinGrpTime != null && message.hasOwnProperty("uint64JoinGrpTime"))
                        if (!$util.isInteger(message.uint64JoinGrpTime) && !(message.uint64JoinGrpTime && $util.isInteger(message.uint64JoinGrpTime.low) && $util.isInteger(message.uint64JoinGrpTime.high)))
                            return "uint64JoinGrpTime: integer|Long expected";
                    if (message.uint64QuitGrpTime != null && message.hasOwnProperty("uint64QuitGrpTime"))
                        if (!$util.isInteger(message.uint64QuitGrpTime) && !(message.uint64QuitGrpTime && $util.isInteger(message.uint64QuitGrpTime.low) && $util.isInteger(message.uint64QuitGrpTime.high)))
                            return "uint64QuitGrpTime: integer|Long expected";
                    return null;
                };

                /**
                 * Creates a MsgPayGroupExt message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.MsgPayGroupExt} MsgPayGroupExt
                 */
                MsgPayGroupExt.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.MsgPayGroupExt)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.MsgPayGroupExt();
                    if (object.uint64JoinGrpTime != null)
                        if ($util.Long)
                            (message.uint64JoinGrpTime = $util.Long.fromValue(object.uint64JoinGrpTime)).unsigned = true;
                        else if (typeof object.uint64JoinGrpTime === "string")
                            message.uint64JoinGrpTime = parseInt(object.uint64JoinGrpTime, 10);
                        else if (typeof object.uint64JoinGrpTime === "number")
                            message.uint64JoinGrpTime = object.uint64JoinGrpTime;
                        else if (typeof object.uint64JoinGrpTime === "object")
                            message.uint64JoinGrpTime = new $util.LongBits(object.uint64JoinGrpTime.low >>> 0, object.uint64JoinGrpTime.high >>> 0).toNumber(true);
                    if (object.uint64QuitGrpTime != null)
                        if ($util.Long)
                            (message.uint64QuitGrpTime = $util.Long.fromValue(object.uint64QuitGrpTime)).unsigned = true;
                        else if (typeof object.uint64QuitGrpTime === "string")
                            message.uint64QuitGrpTime = parseInt(object.uint64QuitGrpTime, 10);
                        else if (typeof object.uint64QuitGrpTime === "number")
                            message.uint64QuitGrpTime = object.uint64QuitGrpTime;
                        else if (typeof object.uint64QuitGrpTime === "object")
                            message.uint64QuitGrpTime = new $util.LongBits(object.uint64QuitGrpTime.low >>> 0, object.uint64QuitGrpTime.high >>> 0).toNumber(true);
                    return message;
                };

                /**
                 * Creates a plain object from a MsgPayGroupExt message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @static
                 * @param {tencent.mobileim.structmsg.MsgPayGroupExt} message MsgPayGroupExt
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                MsgPayGroupExt.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.uint64JoinGrpTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.uint64JoinGrpTime = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.uint64QuitGrpTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.uint64QuitGrpTime = options.longs === String ? "0" : 0;
                    }
                    if (message.uint64JoinGrpTime != null && message.hasOwnProperty("uint64JoinGrpTime"))
                        if (typeof message.uint64JoinGrpTime === "number")
                            object.uint64JoinGrpTime = options.longs === String ? String(message.uint64JoinGrpTime) : message.uint64JoinGrpTime;
                        else
                            object.uint64JoinGrpTime = options.longs === String ? $util.Long.prototype.toString.call(message.uint64JoinGrpTime) : options.longs === Number ? new $util.LongBits(message.uint64JoinGrpTime.low >>> 0, message.uint64JoinGrpTime.high >>> 0).toNumber(true) : message.uint64JoinGrpTime;
                    if (message.uint64QuitGrpTime != null && message.hasOwnProperty("uint64QuitGrpTime"))
                        if (typeof message.uint64QuitGrpTime === "number")
                            object.uint64QuitGrpTime = options.longs === String ? String(message.uint64QuitGrpTime) : message.uint64QuitGrpTime;
                        else
                            object.uint64QuitGrpTime = options.longs === String ? $util.Long.prototype.toString.call(message.uint64QuitGrpTime) : options.longs === Number ? new $util.LongBits(message.uint64QuitGrpTime.low >>> 0, message.uint64QuitGrpTime.high >>> 0).toNumber(true) : message.uint64QuitGrpTime;
                    return object;
                };

                /**
                 * Converts this MsgPayGroupExt to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                MsgPayGroupExt.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for MsgPayGroupExt
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.MsgPayGroupExt
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                MsgPayGroupExt.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.MsgPayGroupExt";
                };

                return MsgPayGroupExt;
            })();

            structmsg.SystemMsg = (function() {

                /**
                 * Properties of a SystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @interface ISystemMsg
                 * @property {number|null} [subType] SystemMsg subType
                 * @property {string|null} [msgTitle] SystemMsg msgTitle
                 * @property {string|null} [msgDescribe] SystemMsg msgDescribe
                 * @property {string|null} [msgAdditional] SystemMsg msgAdditional
                 * @property {string|null} [msgSource] SystemMsg msgSource
                 * @property {string|null} [msgDecided] SystemMsg msgDecided
                 * @property {number|null} [srcId] SystemMsg srcId
                 * @property {number|null} [subSrcId] SystemMsg subSrcId
                 * @property {Array.<tencent.mobileim.structmsg.ISystemMsgAction>|null} [actions] SystemMsg actions
                 * @property {number|Long|null} [groupCode] SystemMsg groupCode
                 * @property {number|Long|null} [actionUin] SystemMsg actionUin
                 * @property {number|null} [groupMsgType] SystemMsg groupMsgType
                 * @property {number|null} [groupInviterRole] SystemMsg groupInviterRole
                 * @property {tencent.mobileim.structmsg.IFriendInfo|null} [friendInfo] SystemMsg friendInfo
                 * @property {tencent.mobileim.structmsg.IGroupInfo|null} [groupInfo] SystemMsg groupInfo
                 * @property {number|Long|null} [actorUin] SystemMsg actorUin
                 * @property {string|null} [msgActorDescribe] SystemMsg msgActorDescribe
                 * @property {string|null} [msgAdditionalList] SystemMsg msgAdditionalList
                 * @property {number|null} [relation] SystemMsg relation
                 * @property {number|null} [reqsubtype] SystemMsg reqsubtype
                 * @property {number|Long|null} [cloneUin] SystemMsg cloneUin
                 * @property {number|Long|null} [uint64DiscussUin] SystemMsg uint64DiscussUin
                 * @property {number|Long|null} [uint64EimGroupId] SystemMsg uint64EimGroupId
                 * @property {tencent.mobileim.structmsg.IMsgInviteExt|null} [msgInviteExtinfo] SystemMsg msgInviteExtinfo
                 * @property {tencent.mobileim.structmsg.IMsgPayGroupExt|null} [msgPayGroupExtinfo] SystemMsg msgPayGroupExtinfo
                 * @property {number|null} [uint32SourceFlag] SystemMsg uint32SourceFlag
                 * @property {Uint8Array|null} [bytesGameNick] SystemMsg bytesGameNick
                 * @property {Uint8Array|null} [bytesGameMsg] SystemMsg bytesGameMsg
                 * @property {number|null} [uint32GroupFlagext3] SystemMsg uint32GroupFlagext3
                 * @property {number|Long|null} [uint64GroupOwnerUin] SystemMsg uint64GroupOwnerUin
                 * @property {number|null} [uint32DoubtFlag] SystemMsg uint32DoubtFlag
                 * @property {Uint8Array|null} [bytesWarningTips] SystemMsg bytesWarningTips
                 * @property {Uint8Array|null} [bytesNameMore] SystemMsg bytesNameMore
                 * @property {Uint8Array|null} [bytesAddtion] SystemMsg bytesAddtion
                 * @property {Uint8Array|null} [bytesTransparentGroupNotify] SystemMsg bytesTransparentGroupNotify
                 * @property {number|null} [reqUinFaceid] SystemMsg reqUinFaceid
                 * @property {string|null} [reqUinNick] SystemMsg reqUinNick
                 * @property {string|null} [groupName] SystemMsg groupName
                 * @property {string|null} [actionUinNick] SystemMsg actionUinNick
                 * @property {string|null} [msgQna] SystemMsg msgQna
                 * @property {string|null} [msgDetail] SystemMsg msgDetail
                 * @property {number|null} [groupExtFlag] SystemMsg groupExtFlag
                 * @property {string|null} [actorUinNick] SystemMsg actorUinNick
                 * @property {Uint8Array|null} [picUrl] SystemMsg picUrl
                 * @property {string|null} [cloneUinNick] SystemMsg cloneUinNick
                 * @property {Uint8Array|null} [reqUinBusinessCard] SystemMsg reqUinBusinessCard
                 * @property {Uint8Array|null} [eimGroupIdName] SystemMsg eimGroupIdName
                 * @property {Uint8Array|null} [reqUinPreRemark] SystemMsg reqUinPreRemark
                 * @property {Uint8Array|null} [actionUinQqNick] SystemMsg actionUinQqNick
                 * @property {Uint8Array|null} [actionUinRemark] SystemMsg actionUinRemark
                 * @property {number|null} [reqUinGender] SystemMsg reqUinGender
                 * @property {number|null} [reqUinAge] SystemMsg reqUinAge
                 * @property {number|null} [uint32C2cInviteJoinGroupFlag] SystemMsg uint32C2cInviteJoinGroupFlag
                 * @property {number|null} [cardSwitch] SystemMsg cardSwitch
                 * @property {Uint8Array|null} [bytesSourceDesc] SystemMsg bytesSourceDesc
                 * @property {string|null} [uid] SystemMsg uid
                 * @property {Uint8Array|null} [bytesGroupTransInfo] SystemMsg bytesGroupTransInfo
                 */

                /**
                 * Constructs a new SystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a SystemMsg.
                 * @implements ISystemMsg
                 * @constructor
                 * @param {tencent.mobileim.structmsg.ISystemMsg=} [properties] Properties to set
                 */
                function SystemMsg(properties) {
                    this.actions = [];
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * SystemMsg subType.
                 * @member {number} subType
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.subType = 0;

                /**
                 * SystemMsg msgTitle.
                 * @member {string} msgTitle
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgTitle = "";

                /**
                 * SystemMsg msgDescribe.
                 * @member {string} msgDescribe
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgDescribe = "";

                /**
                 * SystemMsg msgAdditional.
                 * @member {string} msgAdditional
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgAdditional = "";

                /**
                 * SystemMsg msgSource.
                 * @member {string} msgSource
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgSource = "";

                /**
                 * SystemMsg msgDecided.
                 * @member {string} msgDecided
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgDecided = "";

                /**
                 * SystemMsg srcId.
                 * @member {number} srcId
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.srcId = 0;

                /**
                 * SystemMsg subSrcId.
                 * @member {number} subSrcId
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.subSrcId = 0;

                /**
                 * SystemMsg actions.
                 * @member {Array.<tencent.mobileim.structmsg.ISystemMsgAction>} actions
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.actions = $util.emptyArray;

                /**
                 * SystemMsg groupCode.
                 * @member {number|Long} groupCode
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.groupCode = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * SystemMsg actionUin.
                 * @member {number|Long} actionUin
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.actionUin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * SystemMsg groupMsgType.
                 * @member {number} groupMsgType
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.groupMsgType = 0;

                /**
                 * SystemMsg groupInviterRole.
                 * @member {number} groupInviterRole
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.groupInviterRole = 0;

                /**
                 * SystemMsg friendInfo.
                 * @member {tencent.mobileim.structmsg.IFriendInfo|null|undefined} friendInfo
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.friendInfo = null;

                /**
                 * SystemMsg groupInfo.
                 * @member {tencent.mobileim.structmsg.IGroupInfo|null|undefined} groupInfo
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.groupInfo = null;

                /**
                 * SystemMsg actorUin.
                 * @member {number|Long} actorUin
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.actorUin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * SystemMsg msgActorDescribe.
                 * @member {string} msgActorDescribe
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgActorDescribe = "";

                /**
                 * SystemMsg msgAdditionalList.
                 * @member {string} msgAdditionalList
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgAdditionalList = "";

                /**
                 * SystemMsg relation.
                 * @member {number} relation
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.relation = 0;

                /**
                 * SystemMsg reqsubtype.
                 * @member {number} reqsubtype
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.reqsubtype = 0;

                /**
                 * SystemMsg cloneUin.
                 * @member {number|Long} cloneUin
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.cloneUin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * SystemMsg uint64DiscussUin.
                 * @member {number|Long} uint64DiscussUin
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.uint64DiscussUin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * SystemMsg uint64EimGroupId.
                 * @member {number|Long} uint64EimGroupId
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.uint64EimGroupId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * SystemMsg msgInviteExtinfo.
                 * @member {tencent.mobileim.structmsg.IMsgInviteExt|null|undefined} msgInviteExtinfo
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgInviteExtinfo = null;

                /**
                 * SystemMsg msgPayGroupExtinfo.
                 * @member {tencent.mobileim.structmsg.IMsgPayGroupExt|null|undefined} msgPayGroupExtinfo
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgPayGroupExtinfo = null;

                /**
                 * SystemMsg uint32SourceFlag.
                 * @member {number} uint32SourceFlag
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.uint32SourceFlag = 0;

                /**
                 * SystemMsg bytesGameNick.
                 * @member {Uint8Array} bytesGameNick
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.bytesGameNick = $util.newBuffer([]);

                /**
                 * SystemMsg bytesGameMsg.
                 * @member {Uint8Array} bytesGameMsg
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.bytesGameMsg = $util.newBuffer([]);

                /**
                 * SystemMsg uint32GroupFlagext3.
                 * @member {number} uint32GroupFlagext3
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.uint32GroupFlagext3 = 0;

                /**
                 * SystemMsg uint64GroupOwnerUin.
                 * @member {number|Long} uint64GroupOwnerUin
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.uint64GroupOwnerUin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * SystemMsg uint32DoubtFlag.
                 * @member {number} uint32DoubtFlag
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.uint32DoubtFlag = 0;

                /**
                 * SystemMsg bytesWarningTips.
                 * @member {Uint8Array} bytesWarningTips
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.bytesWarningTips = $util.newBuffer([]);

                /**
                 * SystemMsg bytesNameMore.
                 * @member {Uint8Array} bytesNameMore
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.bytesNameMore = $util.newBuffer([]);

                /**
                 * SystemMsg bytesAddtion.
                 * @member {Uint8Array} bytesAddtion
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.bytesAddtion = $util.newBuffer([]);

                /**
                 * SystemMsg bytesTransparentGroupNotify.
                 * @member {Uint8Array} bytesTransparentGroupNotify
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.bytesTransparentGroupNotify = $util.newBuffer([]);

                /**
                 * SystemMsg reqUinFaceid.
                 * @member {number} reqUinFaceid
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.reqUinFaceid = 0;

                /**
                 * SystemMsg reqUinNick.
                 * @member {string} reqUinNick
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.reqUinNick = "";

                /**
                 * SystemMsg groupName.
                 * @member {string} groupName
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.groupName = "";

                /**
                 * SystemMsg actionUinNick.
                 * @member {string} actionUinNick
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.actionUinNick = "";

                /**
                 * SystemMsg msgQna.
                 * @member {string} msgQna
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgQna = "";

                /**
                 * SystemMsg msgDetail.
                 * @member {string} msgDetail
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.msgDetail = "";

                /**
                 * SystemMsg groupExtFlag.
                 * @member {number} groupExtFlag
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.groupExtFlag = 0;

                /**
                 * SystemMsg actorUinNick.
                 * @member {string} actorUinNick
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.actorUinNick = "";

                /**
                 * SystemMsg picUrl.
                 * @member {Uint8Array} picUrl
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.picUrl = $util.newBuffer([]);

                /**
                 * SystemMsg cloneUinNick.
                 * @member {string} cloneUinNick
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.cloneUinNick = "";

                /**
                 * SystemMsg reqUinBusinessCard.
                 * @member {Uint8Array} reqUinBusinessCard
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.reqUinBusinessCard = $util.newBuffer([]);

                /**
                 * SystemMsg eimGroupIdName.
                 * @member {Uint8Array} eimGroupIdName
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.eimGroupIdName = $util.newBuffer([]);

                /**
                 * SystemMsg reqUinPreRemark.
                 * @member {Uint8Array} reqUinPreRemark
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.reqUinPreRemark = $util.newBuffer([]);

                /**
                 * SystemMsg actionUinQqNick.
                 * @member {Uint8Array} actionUinQqNick
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.actionUinQqNick = $util.newBuffer([]);

                /**
                 * SystemMsg actionUinRemark.
                 * @member {Uint8Array} actionUinRemark
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.actionUinRemark = $util.newBuffer([]);

                /**
                 * SystemMsg reqUinGender.
                 * @member {number} reqUinGender
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.reqUinGender = 0;

                /**
                 * SystemMsg reqUinAge.
                 * @member {number} reqUinAge
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.reqUinAge = 0;

                /**
                 * SystemMsg uint32C2cInviteJoinGroupFlag.
                 * @member {number} uint32C2cInviteJoinGroupFlag
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.uint32C2cInviteJoinGroupFlag = 0;

                /**
                 * SystemMsg cardSwitch.
                 * @member {number} cardSwitch
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.cardSwitch = 0;

                /**
                 * SystemMsg bytesSourceDesc.
                 * @member {Uint8Array} bytesSourceDesc
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.bytesSourceDesc = $util.newBuffer([]);

                /**
                 * SystemMsg uid.
                 * @member {string} uid
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.uid = "";

                /**
                 * SystemMsg bytesGroupTransInfo.
                 * @member {Uint8Array} bytesGroupTransInfo
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 */
                SystemMsg.prototype.bytesGroupTransInfo = $util.newBuffer([]);

                /**
                 * Creates a new SystemMsg instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.ISystemMsg=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.SystemMsg} SystemMsg instance
                 */
                SystemMsg.create = function create(properties) {
                    return new SystemMsg(properties);
                };

                /**
                 * Encodes the specified SystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsg.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.ISystemMsg} message SystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SystemMsg.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.subType != null && Object.hasOwnProperty.call(message, "subType"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.subType);
                    if (message.msgTitle != null && Object.hasOwnProperty.call(message, "msgTitle"))
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.msgTitle);
                    if (message.msgDescribe != null && Object.hasOwnProperty.call(message, "msgDescribe"))
                        writer.uint32(/* id 3, wireType 2 =*/26).string(message.msgDescribe);
                    if (message.msgAdditional != null && Object.hasOwnProperty.call(message, "msgAdditional"))
                        writer.uint32(/* id 4, wireType 2 =*/34).string(message.msgAdditional);
                    if (message.msgSource != null && Object.hasOwnProperty.call(message, "msgSource"))
                        writer.uint32(/* id 5, wireType 2 =*/42).string(message.msgSource);
                    if (message.msgDecided != null && Object.hasOwnProperty.call(message, "msgDecided"))
                        writer.uint32(/* id 6, wireType 2 =*/50).string(message.msgDecided);
                    if (message.srcId != null && Object.hasOwnProperty.call(message, "srcId"))
                        writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.srcId);
                    if (message.subSrcId != null && Object.hasOwnProperty.call(message, "subSrcId"))
                        writer.uint32(/* id 8, wireType 0 =*/64).uint32(message.subSrcId);
                    if (message.actions != null && message.actions.length)
                        for (let i = 0; i < message.actions.length; ++i)
                            $root.tencent.mobileim.structmsg.SystemMsgAction.encode(message.actions[i], writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
                    if (message.groupCode != null && Object.hasOwnProperty.call(message, "groupCode"))
                        writer.uint32(/* id 10, wireType 0 =*/80).uint64(message.groupCode);
                    if (message.actionUin != null && Object.hasOwnProperty.call(message, "actionUin"))
                        writer.uint32(/* id 11, wireType 0 =*/88).uint64(message.actionUin);
                    if (message.groupMsgType != null && Object.hasOwnProperty.call(message, "groupMsgType"))
                        writer.uint32(/* id 12, wireType 0 =*/96).uint32(message.groupMsgType);
                    if (message.groupInviterRole != null && Object.hasOwnProperty.call(message, "groupInviterRole"))
                        writer.uint32(/* id 13, wireType 0 =*/104).uint32(message.groupInviterRole);
                    if (message.friendInfo != null && Object.hasOwnProperty.call(message, "friendInfo"))
                        $root.tencent.mobileim.structmsg.FriendInfo.encode(message.friendInfo, writer.uint32(/* id 14, wireType 2 =*/114).fork()).ldelim();
                    if (message.groupInfo != null && Object.hasOwnProperty.call(message, "groupInfo"))
                        $root.tencent.mobileim.structmsg.GroupInfo.encode(message.groupInfo, writer.uint32(/* id 15, wireType 2 =*/122).fork()).ldelim();
                    if (message.actorUin != null && Object.hasOwnProperty.call(message, "actorUin"))
                        writer.uint32(/* id 16, wireType 0 =*/128).uint64(message.actorUin);
                    if (message.msgActorDescribe != null && Object.hasOwnProperty.call(message, "msgActorDescribe"))
                        writer.uint32(/* id 17, wireType 2 =*/138).string(message.msgActorDescribe);
                    if (message.msgAdditionalList != null && Object.hasOwnProperty.call(message, "msgAdditionalList"))
                        writer.uint32(/* id 18, wireType 2 =*/146).string(message.msgAdditionalList);
                    if (message.relation != null && Object.hasOwnProperty.call(message, "relation"))
                        writer.uint32(/* id 19, wireType 0 =*/152).uint32(message.relation);
                    if (message.reqsubtype != null && Object.hasOwnProperty.call(message, "reqsubtype"))
                        writer.uint32(/* id 20, wireType 0 =*/160).uint32(message.reqsubtype);
                    if (message.cloneUin != null && Object.hasOwnProperty.call(message, "cloneUin"))
                        writer.uint32(/* id 21, wireType 0 =*/168).uint64(message.cloneUin);
                    if (message.uint64DiscussUin != null && Object.hasOwnProperty.call(message, "uint64DiscussUin"))
                        writer.uint32(/* id 22, wireType 0 =*/176).uint64(message.uint64DiscussUin);
                    if (message.uint64EimGroupId != null && Object.hasOwnProperty.call(message, "uint64EimGroupId"))
                        writer.uint32(/* id 23, wireType 0 =*/184).uint64(message.uint64EimGroupId);
                    if (message.msgInviteExtinfo != null && Object.hasOwnProperty.call(message, "msgInviteExtinfo"))
                        $root.tencent.mobileim.structmsg.MsgInviteExt.encode(message.msgInviteExtinfo, writer.uint32(/* id 24, wireType 2 =*/194).fork()).ldelim();
                    if (message.msgPayGroupExtinfo != null && Object.hasOwnProperty.call(message, "msgPayGroupExtinfo"))
                        $root.tencent.mobileim.structmsg.MsgPayGroupExt.encode(message.msgPayGroupExtinfo, writer.uint32(/* id 25, wireType 2 =*/202).fork()).ldelim();
                    if (message.uint32SourceFlag != null && Object.hasOwnProperty.call(message, "uint32SourceFlag"))
                        writer.uint32(/* id 26, wireType 0 =*/208).uint32(message.uint32SourceFlag);
                    if (message.bytesGameNick != null && Object.hasOwnProperty.call(message, "bytesGameNick"))
                        writer.uint32(/* id 27, wireType 2 =*/218).bytes(message.bytesGameNick);
                    if (message.bytesGameMsg != null && Object.hasOwnProperty.call(message, "bytesGameMsg"))
                        writer.uint32(/* id 28, wireType 2 =*/226).bytes(message.bytesGameMsg);
                    if (message.uint32GroupFlagext3 != null && Object.hasOwnProperty.call(message, "uint32GroupFlagext3"))
                        writer.uint32(/* id 29, wireType 0 =*/232).uint32(message.uint32GroupFlagext3);
                    if (message.uint64GroupOwnerUin != null && Object.hasOwnProperty.call(message, "uint64GroupOwnerUin"))
                        writer.uint32(/* id 30, wireType 0 =*/240).uint64(message.uint64GroupOwnerUin);
                    if (message.uint32DoubtFlag != null && Object.hasOwnProperty.call(message, "uint32DoubtFlag"))
                        writer.uint32(/* id 31, wireType 0 =*/248).uint32(message.uint32DoubtFlag);
                    if (message.bytesWarningTips != null && Object.hasOwnProperty.call(message, "bytesWarningTips"))
                        writer.uint32(/* id 32, wireType 2 =*/258).bytes(message.bytesWarningTips);
                    if (message.bytesNameMore != null && Object.hasOwnProperty.call(message, "bytesNameMore"))
                        writer.uint32(/* id 33, wireType 2 =*/266).bytes(message.bytesNameMore);
                    if (message.bytesAddtion != null && Object.hasOwnProperty.call(message, "bytesAddtion"))
                        writer.uint32(/* id 34, wireType 2 =*/274).bytes(message.bytesAddtion);
                    if (message.bytesTransparentGroupNotify != null && Object.hasOwnProperty.call(message, "bytesTransparentGroupNotify"))
                        writer.uint32(/* id 35, wireType 2 =*/282).bytes(message.bytesTransparentGroupNotify);
                    if (message.reqUinFaceid != null && Object.hasOwnProperty.call(message, "reqUinFaceid"))
                        writer.uint32(/* id 50, wireType 0 =*/400).int32(message.reqUinFaceid);
                    if (message.reqUinNick != null && Object.hasOwnProperty.call(message, "reqUinNick"))
                        writer.uint32(/* id 51, wireType 2 =*/410).string(message.reqUinNick);
                    if (message.groupName != null && Object.hasOwnProperty.call(message, "groupName"))
                        writer.uint32(/* id 52, wireType 2 =*/418).string(message.groupName);
                    if (message.actionUinNick != null && Object.hasOwnProperty.call(message, "actionUinNick"))
                        writer.uint32(/* id 53, wireType 2 =*/426).string(message.actionUinNick);
                    if (message.msgQna != null && Object.hasOwnProperty.call(message, "msgQna"))
                        writer.uint32(/* id 54, wireType 2 =*/434).string(message.msgQna);
                    if (message.msgDetail != null && Object.hasOwnProperty.call(message, "msgDetail"))
                        writer.uint32(/* id 55, wireType 2 =*/442).string(message.msgDetail);
                    if (message.groupExtFlag != null && Object.hasOwnProperty.call(message, "groupExtFlag"))
                        writer.uint32(/* id 57, wireType 0 =*/456).uint32(message.groupExtFlag);
                    if (message.actorUinNick != null && Object.hasOwnProperty.call(message, "actorUinNick"))
                        writer.uint32(/* id 58, wireType 2 =*/466).string(message.actorUinNick);
                    if (message.picUrl != null && Object.hasOwnProperty.call(message, "picUrl"))
                        writer.uint32(/* id 59, wireType 2 =*/474).bytes(message.picUrl);
                    if (message.cloneUinNick != null && Object.hasOwnProperty.call(message, "cloneUinNick"))
                        writer.uint32(/* id 60, wireType 2 =*/482).string(message.cloneUinNick);
                    if (message.reqUinBusinessCard != null && Object.hasOwnProperty.call(message, "reqUinBusinessCard"))
                        writer.uint32(/* id 61, wireType 2 =*/490).bytes(message.reqUinBusinessCard);
                    if (message.eimGroupIdName != null && Object.hasOwnProperty.call(message, "eimGroupIdName"))
                        writer.uint32(/* id 63, wireType 2 =*/506).bytes(message.eimGroupIdName);
                    if (message.reqUinPreRemark != null && Object.hasOwnProperty.call(message, "reqUinPreRemark"))
                        writer.uint32(/* id 64, wireType 2 =*/514).bytes(message.reqUinPreRemark);
                    if (message.actionUinQqNick != null && Object.hasOwnProperty.call(message, "actionUinQqNick"))
                        writer.uint32(/* id 65, wireType 2 =*/522).bytes(message.actionUinQqNick);
                    if (message.actionUinRemark != null && Object.hasOwnProperty.call(message, "actionUinRemark"))
                        writer.uint32(/* id 66, wireType 2 =*/530).bytes(message.actionUinRemark);
                    if (message.reqUinGender != null && Object.hasOwnProperty.call(message, "reqUinGender"))
                        writer.uint32(/* id 67, wireType 0 =*/536).uint32(message.reqUinGender);
                    if (message.reqUinAge != null && Object.hasOwnProperty.call(message, "reqUinAge"))
                        writer.uint32(/* id 68, wireType 0 =*/544).uint32(message.reqUinAge);
                    if (message.uint32C2cInviteJoinGroupFlag != null && Object.hasOwnProperty.call(message, "uint32C2cInviteJoinGroupFlag"))
                        writer.uint32(/* id 69, wireType 0 =*/552).uint32(message.uint32C2cInviteJoinGroupFlag);
                    if (message.cardSwitch != null && Object.hasOwnProperty.call(message, "cardSwitch"))
                        writer.uint32(/* id 101, wireType 0 =*/808).uint32(message.cardSwitch);
                    if (message.bytesSourceDesc != null && Object.hasOwnProperty.call(message, "bytesSourceDesc"))
                        writer.uint32(/* id 108, wireType 2 =*/866).bytes(message.bytesSourceDesc);
                    if (message.uid != null && Object.hasOwnProperty.call(message, "uid"))
                        writer.uint32(/* id 110, wireType 2 =*/882).string(message.uid);
                    if (message.bytesGroupTransInfo != null && Object.hasOwnProperty.call(message, "bytesGroupTransInfo"))
                        writer.uint32(/* id 112, wireType 2 =*/898).bytes(message.bytesGroupTransInfo);
                    return writer;
                };

                /**
                 * Encodes the specified SystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.SystemMsg.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.ISystemMsg} message SystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                SystemMsg.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a SystemMsg message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.SystemMsg} SystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SystemMsg.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.SystemMsg();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.subType = reader.uint32();
                                break;
                            }
                        case 2: {
                                message.msgTitle = reader.string();
                                break;
                            }
                        case 3: {
                                message.msgDescribe = reader.string();
                                break;
                            }
                        case 4: {
                                message.msgAdditional = reader.string();
                                break;
                            }
                        case 5: {
                                message.msgSource = reader.string();
                                break;
                            }
                        case 6: {
                                message.msgDecided = reader.string();
                                break;
                            }
                        case 7: {
                                message.srcId = reader.uint32();
                                break;
                            }
                        case 8: {
                                message.subSrcId = reader.uint32();
                                break;
                            }
                        case 9: {
                                if (!(message.actions && message.actions.length))
                                    message.actions = [];
                                message.actions.push($root.tencent.mobileim.structmsg.SystemMsgAction.decode(reader, reader.uint32()));
                                break;
                            }
                        case 10: {
                                message.groupCode = reader.uint64();
                                break;
                            }
                        case 11: {
                                message.actionUin = reader.uint64();
                                break;
                            }
                        case 12: {
                                message.groupMsgType = reader.uint32();
                                break;
                            }
                        case 13: {
                                message.groupInviterRole = reader.uint32();
                                break;
                            }
                        case 14: {
                                message.friendInfo = $root.tencent.mobileim.structmsg.FriendInfo.decode(reader, reader.uint32());
                                break;
                            }
                        case 15: {
                                message.groupInfo = $root.tencent.mobileim.structmsg.GroupInfo.decode(reader, reader.uint32());
                                break;
                            }
                        case 16: {
                                message.actorUin = reader.uint64();
                                break;
                            }
                        case 17: {
                                message.msgActorDescribe = reader.string();
                                break;
                            }
                        case 18: {
                                message.msgAdditionalList = reader.string();
                                break;
                            }
                        case 19: {
                                message.relation = reader.uint32();
                                break;
                            }
                        case 20: {
                                message.reqsubtype = reader.uint32();
                                break;
                            }
                        case 21: {
                                message.cloneUin = reader.uint64();
                                break;
                            }
                        case 22: {
                                message.uint64DiscussUin = reader.uint64();
                                break;
                            }
                        case 23: {
                                message.uint64EimGroupId = reader.uint64();
                                break;
                            }
                        case 24: {
                                message.msgInviteExtinfo = $root.tencent.mobileim.structmsg.MsgInviteExt.decode(reader, reader.uint32());
                                break;
                            }
                        case 25: {
                                message.msgPayGroupExtinfo = $root.tencent.mobileim.structmsg.MsgPayGroupExt.decode(reader, reader.uint32());
                                break;
                            }
                        case 26: {
                                message.uint32SourceFlag = reader.uint32();
                                break;
                            }
                        case 27: {
                                message.bytesGameNick = reader.bytes();
                                break;
                            }
                        case 28: {
                                message.bytesGameMsg = reader.bytes();
                                break;
                            }
                        case 29: {
                                message.uint32GroupFlagext3 = reader.uint32();
                                break;
                            }
                        case 30: {
                                message.uint64GroupOwnerUin = reader.uint64();
                                break;
                            }
                        case 31: {
                                message.uint32DoubtFlag = reader.uint32();
                                break;
                            }
                        case 32: {
                                message.bytesWarningTips = reader.bytes();
                                break;
                            }
                        case 33: {
                                message.bytesNameMore = reader.bytes();
                                break;
                            }
                        case 34: {
                                message.bytesAddtion = reader.bytes();
                                break;
                            }
                        case 35: {
                                message.bytesTransparentGroupNotify = reader.bytes();
                                break;
                            }
                        case 50: {
                                message.reqUinFaceid = reader.int32();
                                break;
                            }
                        case 51: {
                                message.reqUinNick = reader.string();
                                break;
                            }
                        case 52: {
                                message.groupName = reader.string();
                                break;
                            }
                        case 53: {
                                message.actionUinNick = reader.string();
                                break;
                            }
                        case 54: {
                                message.msgQna = reader.string();
                                break;
                            }
                        case 55: {
                                message.msgDetail = reader.string();
                                break;
                            }
                        case 57: {
                                message.groupExtFlag = reader.uint32();
                                break;
                            }
                        case 58: {
                                message.actorUinNick = reader.string();
                                break;
                            }
                        case 59: {
                                message.picUrl = reader.bytes();
                                break;
                            }
                        case 60: {
                                message.cloneUinNick = reader.string();
                                break;
                            }
                        case 61: {
                                message.reqUinBusinessCard = reader.bytes();
                                break;
                            }
                        case 63: {
                                message.eimGroupIdName = reader.bytes();
                                break;
                            }
                        case 64: {
                                message.reqUinPreRemark = reader.bytes();
                                break;
                            }
                        case 65: {
                                message.actionUinQqNick = reader.bytes();
                                break;
                            }
                        case 66: {
                                message.actionUinRemark = reader.bytes();
                                break;
                            }
                        case 67: {
                                message.reqUinGender = reader.uint32();
                                break;
                            }
                        case 68: {
                                message.reqUinAge = reader.uint32();
                                break;
                            }
                        case 69: {
                                message.uint32C2cInviteJoinGroupFlag = reader.uint32();
                                break;
                            }
                        case 101: {
                                message.cardSwitch = reader.uint32();
                                break;
                            }
                        case 108: {
                                message.bytesSourceDesc = reader.bytes();
                                break;
                            }
                        case 110: {
                                message.uid = reader.string();
                                break;
                            }
                        case 112: {
                                message.bytesGroupTransInfo = reader.bytes();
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
                 * Decodes a SystemMsg message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.SystemMsg} SystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                SystemMsg.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a SystemMsg message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                SystemMsg.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.subType != null && message.hasOwnProperty("subType"))
                        if (!$util.isInteger(message.subType))
                            return "subType: integer expected";
                    if (message.msgTitle != null && message.hasOwnProperty("msgTitle"))
                        if (!$util.isString(message.msgTitle))
                            return "msgTitle: string expected";
                    if (message.msgDescribe != null && message.hasOwnProperty("msgDescribe"))
                        if (!$util.isString(message.msgDescribe))
                            return "msgDescribe: string expected";
                    if (message.msgAdditional != null && message.hasOwnProperty("msgAdditional"))
                        if (!$util.isString(message.msgAdditional))
                            return "msgAdditional: string expected";
                    if (message.msgSource != null && message.hasOwnProperty("msgSource"))
                        if (!$util.isString(message.msgSource))
                            return "msgSource: string expected";
                    if (message.msgDecided != null && message.hasOwnProperty("msgDecided"))
                        if (!$util.isString(message.msgDecided))
                            return "msgDecided: string expected";
                    if (message.srcId != null && message.hasOwnProperty("srcId"))
                        if (!$util.isInteger(message.srcId))
                            return "srcId: integer expected";
                    if (message.subSrcId != null && message.hasOwnProperty("subSrcId"))
                        if (!$util.isInteger(message.subSrcId))
                            return "subSrcId: integer expected";
                    if (message.actions != null && message.hasOwnProperty("actions")) {
                        if (!Array.isArray(message.actions))
                            return "actions: array expected";
                        for (let i = 0; i < message.actions.length; ++i) {
                            let error = $root.tencent.mobileim.structmsg.SystemMsgAction.verify(message.actions[i]);
                            if (error)
                                return "actions." + error;
                        }
                    }
                    if (message.groupCode != null && message.hasOwnProperty("groupCode"))
                        if (!$util.isInteger(message.groupCode) && !(message.groupCode && $util.isInteger(message.groupCode.low) && $util.isInteger(message.groupCode.high)))
                            return "groupCode: integer|Long expected";
                    if (message.actionUin != null && message.hasOwnProperty("actionUin"))
                        if (!$util.isInteger(message.actionUin) && !(message.actionUin && $util.isInteger(message.actionUin.low) && $util.isInteger(message.actionUin.high)))
                            return "actionUin: integer|Long expected";
                    if (message.groupMsgType != null && message.hasOwnProperty("groupMsgType"))
                        if (!$util.isInteger(message.groupMsgType))
                            return "groupMsgType: integer expected";
                    if (message.groupInviterRole != null && message.hasOwnProperty("groupInviterRole"))
                        if (!$util.isInteger(message.groupInviterRole))
                            return "groupInviterRole: integer expected";
                    if (message.friendInfo != null && message.hasOwnProperty("friendInfo")) {
                        let error = $root.tencent.mobileim.structmsg.FriendInfo.verify(message.friendInfo);
                        if (error)
                            return "friendInfo." + error;
                    }
                    if (message.groupInfo != null && message.hasOwnProperty("groupInfo")) {
                        let error = $root.tencent.mobileim.structmsg.GroupInfo.verify(message.groupInfo);
                        if (error)
                            return "groupInfo." + error;
                    }
                    if (message.actorUin != null && message.hasOwnProperty("actorUin"))
                        if (!$util.isInteger(message.actorUin) && !(message.actorUin && $util.isInteger(message.actorUin.low) && $util.isInteger(message.actorUin.high)))
                            return "actorUin: integer|Long expected";
                    if (message.msgActorDescribe != null && message.hasOwnProperty("msgActorDescribe"))
                        if (!$util.isString(message.msgActorDescribe))
                            return "msgActorDescribe: string expected";
                    if (message.msgAdditionalList != null && message.hasOwnProperty("msgAdditionalList"))
                        if (!$util.isString(message.msgAdditionalList))
                            return "msgAdditionalList: string expected";
                    if (message.relation != null && message.hasOwnProperty("relation"))
                        if (!$util.isInteger(message.relation))
                            return "relation: integer expected";
                    if (message.reqsubtype != null && message.hasOwnProperty("reqsubtype"))
                        if (!$util.isInteger(message.reqsubtype))
                            return "reqsubtype: integer expected";
                    if (message.cloneUin != null && message.hasOwnProperty("cloneUin"))
                        if (!$util.isInteger(message.cloneUin) && !(message.cloneUin && $util.isInteger(message.cloneUin.low) && $util.isInteger(message.cloneUin.high)))
                            return "cloneUin: integer|Long expected";
                    if (message.uint64DiscussUin != null && message.hasOwnProperty("uint64DiscussUin"))
                        if (!$util.isInteger(message.uint64DiscussUin) && !(message.uint64DiscussUin && $util.isInteger(message.uint64DiscussUin.low) && $util.isInteger(message.uint64DiscussUin.high)))
                            return "uint64DiscussUin: integer|Long expected";
                    if (message.uint64EimGroupId != null && message.hasOwnProperty("uint64EimGroupId"))
                        if (!$util.isInteger(message.uint64EimGroupId) && !(message.uint64EimGroupId && $util.isInteger(message.uint64EimGroupId.low) && $util.isInteger(message.uint64EimGroupId.high)))
                            return "uint64EimGroupId: integer|Long expected";
                    if (message.msgInviteExtinfo != null && message.hasOwnProperty("msgInviteExtinfo")) {
                        let error = $root.tencent.mobileim.structmsg.MsgInviteExt.verify(message.msgInviteExtinfo);
                        if (error)
                            return "msgInviteExtinfo." + error;
                    }
                    if (message.msgPayGroupExtinfo != null && message.hasOwnProperty("msgPayGroupExtinfo")) {
                        let error = $root.tencent.mobileim.structmsg.MsgPayGroupExt.verify(message.msgPayGroupExtinfo);
                        if (error)
                            return "msgPayGroupExtinfo." + error;
                    }
                    if (message.uint32SourceFlag != null && message.hasOwnProperty("uint32SourceFlag"))
                        if (!$util.isInteger(message.uint32SourceFlag))
                            return "uint32SourceFlag: integer expected";
                    if (message.bytesGameNick != null && message.hasOwnProperty("bytesGameNick"))
                        if (!(message.bytesGameNick && typeof message.bytesGameNick.length === "number" || $util.isString(message.bytesGameNick)))
                            return "bytesGameNick: buffer expected";
                    if (message.bytesGameMsg != null && message.hasOwnProperty("bytesGameMsg"))
                        if (!(message.bytesGameMsg && typeof message.bytesGameMsg.length === "number" || $util.isString(message.bytesGameMsg)))
                            return "bytesGameMsg: buffer expected";
                    if (message.uint32GroupFlagext3 != null && message.hasOwnProperty("uint32GroupFlagext3"))
                        if (!$util.isInteger(message.uint32GroupFlagext3))
                            return "uint32GroupFlagext3: integer expected";
                    if (message.uint64GroupOwnerUin != null && message.hasOwnProperty("uint64GroupOwnerUin"))
                        if (!$util.isInteger(message.uint64GroupOwnerUin) && !(message.uint64GroupOwnerUin && $util.isInteger(message.uint64GroupOwnerUin.low) && $util.isInteger(message.uint64GroupOwnerUin.high)))
                            return "uint64GroupOwnerUin: integer|Long expected";
                    if (message.uint32DoubtFlag != null && message.hasOwnProperty("uint32DoubtFlag"))
                        if (!$util.isInteger(message.uint32DoubtFlag))
                            return "uint32DoubtFlag: integer expected";
                    if (message.bytesWarningTips != null && message.hasOwnProperty("bytesWarningTips"))
                        if (!(message.bytesWarningTips && typeof message.bytesWarningTips.length === "number" || $util.isString(message.bytesWarningTips)))
                            return "bytesWarningTips: buffer expected";
                    if (message.bytesNameMore != null && message.hasOwnProperty("bytesNameMore"))
                        if (!(message.bytesNameMore && typeof message.bytesNameMore.length === "number" || $util.isString(message.bytesNameMore)))
                            return "bytesNameMore: buffer expected";
                    if (message.bytesAddtion != null && message.hasOwnProperty("bytesAddtion"))
                        if (!(message.bytesAddtion && typeof message.bytesAddtion.length === "number" || $util.isString(message.bytesAddtion)))
                            return "bytesAddtion: buffer expected";
                    if (message.bytesTransparentGroupNotify != null && message.hasOwnProperty("bytesTransparentGroupNotify"))
                        if (!(message.bytesTransparentGroupNotify && typeof message.bytesTransparentGroupNotify.length === "number" || $util.isString(message.bytesTransparentGroupNotify)))
                            return "bytesTransparentGroupNotify: buffer expected";
                    if (message.reqUinFaceid != null && message.hasOwnProperty("reqUinFaceid"))
                        if (!$util.isInteger(message.reqUinFaceid))
                            return "reqUinFaceid: integer expected";
                    if (message.reqUinNick != null && message.hasOwnProperty("reqUinNick"))
                        if (!$util.isString(message.reqUinNick))
                            return "reqUinNick: string expected";
                    if (message.groupName != null && message.hasOwnProperty("groupName"))
                        if (!$util.isString(message.groupName))
                            return "groupName: string expected";
                    if (message.actionUinNick != null && message.hasOwnProperty("actionUinNick"))
                        if (!$util.isString(message.actionUinNick))
                            return "actionUinNick: string expected";
                    if (message.msgQna != null && message.hasOwnProperty("msgQna"))
                        if (!$util.isString(message.msgQna))
                            return "msgQna: string expected";
                    if (message.msgDetail != null && message.hasOwnProperty("msgDetail"))
                        if (!$util.isString(message.msgDetail))
                            return "msgDetail: string expected";
                    if (message.groupExtFlag != null && message.hasOwnProperty("groupExtFlag"))
                        if (!$util.isInteger(message.groupExtFlag))
                            return "groupExtFlag: integer expected";
                    if (message.actorUinNick != null && message.hasOwnProperty("actorUinNick"))
                        if (!$util.isString(message.actorUinNick))
                            return "actorUinNick: string expected";
                    if (message.picUrl != null && message.hasOwnProperty("picUrl"))
                        if (!(message.picUrl && typeof message.picUrl.length === "number" || $util.isString(message.picUrl)))
                            return "picUrl: buffer expected";
                    if (message.cloneUinNick != null && message.hasOwnProperty("cloneUinNick"))
                        if (!$util.isString(message.cloneUinNick))
                            return "cloneUinNick: string expected";
                    if (message.reqUinBusinessCard != null && message.hasOwnProperty("reqUinBusinessCard"))
                        if (!(message.reqUinBusinessCard && typeof message.reqUinBusinessCard.length === "number" || $util.isString(message.reqUinBusinessCard)))
                            return "reqUinBusinessCard: buffer expected";
                    if (message.eimGroupIdName != null && message.hasOwnProperty("eimGroupIdName"))
                        if (!(message.eimGroupIdName && typeof message.eimGroupIdName.length === "number" || $util.isString(message.eimGroupIdName)))
                            return "eimGroupIdName: buffer expected";
                    if (message.reqUinPreRemark != null && message.hasOwnProperty("reqUinPreRemark"))
                        if (!(message.reqUinPreRemark && typeof message.reqUinPreRemark.length === "number" || $util.isString(message.reqUinPreRemark)))
                            return "reqUinPreRemark: buffer expected";
                    if (message.actionUinQqNick != null && message.hasOwnProperty("actionUinQqNick"))
                        if (!(message.actionUinQqNick && typeof message.actionUinQqNick.length === "number" || $util.isString(message.actionUinQqNick)))
                            return "actionUinQqNick: buffer expected";
                    if (message.actionUinRemark != null && message.hasOwnProperty("actionUinRemark"))
                        if (!(message.actionUinRemark && typeof message.actionUinRemark.length === "number" || $util.isString(message.actionUinRemark)))
                            return "actionUinRemark: buffer expected";
                    if (message.reqUinGender != null && message.hasOwnProperty("reqUinGender"))
                        if (!$util.isInteger(message.reqUinGender))
                            return "reqUinGender: integer expected";
                    if (message.reqUinAge != null && message.hasOwnProperty("reqUinAge"))
                        if (!$util.isInteger(message.reqUinAge))
                            return "reqUinAge: integer expected";
                    if (message.uint32C2cInviteJoinGroupFlag != null && message.hasOwnProperty("uint32C2cInviteJoinGroupFlag"))
                        if (!$util.isInteger(message.uint32C2cInviteJoinGroupFlag))
                            return "uint32C2cInviteJoinGroupFlag: integer expected";
                    if (message.cardSwitch != null && message.hasOwnProperty("cardSwitch"))
                        if (!$util.isInteger(message.cardSwitch))
                            return "cardSwitch: integer expected";
                    if (message.bytesSourceDesc != null && message.hasOwnProperty("bytesSourceDesc"))
                        if (!(message.bytesSourceDesc && typeof message.bytesSourceDesc.length === "number" || $util.isString(message.bytesSourceDesc)))
                            return "bytesSourceDesc: buffer expected";
                    if (message.uid != null && message.hasOwnProperty("uid"))
                        if (!$util.isString(message.uid))
                            return "uid: string expected";
                    if (message.bytesGroupTransInfo != null && message.hasOwnProperty("bytesGroupTransInfo"))
                        if (!(message.bytesGroupTransInfo && typeof message.bytesGroupTransInfo.length === "number" || $util.isString(message.bytesGroupTransInfo)))
                            return "bytesGroupTransInfo: buffer expected";
                    return null;
                };

                /**
                 * Creates a SystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.SystemMsg} SystemMsg
                 */
                SystemMsg.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.SystemMsg)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.SystemMsg();
                    if (object.subType != null)
                        message.subType = object.subType >>> 0;
                    if (object.msgTitle != null)
                        message.msgTitle = String(object.msgTitle);
                    if (object.msgDescribe != null)
                        message.msgDescribe = String(object.msgDescribe);
                    if (object.msgAdditional != null)
                        message.msgAdditional = String(object.msgAdditional);
                    if (object.msgSource != null)
                        message.msgSource = String(object.msgSource);
                    if (object.msgDecided != null)
                        message.msgDecided = String(object.msgDecided);
                    if (object.srcId != null)
                        message.srcId = object.srcId >>> 0;
                    if (object.subSrcId != null)
                        message.subSrcId = object.subSrcId >>> 0;
                    if (object.actions) {
                        if (!Array.isArray(object.actions))
                            throw TypeError(".tencent.mobileim.structmsg.SystemMsg.actions: array expected");
                        message.actions = [];
                        for (let i = 0; i < object.actions.length; ++i) {
                            if (typeof object.actions[i] !== "object")
                                throw TypeError(".tencent.mobileim.structmsg.SystemMsg.actions: object expected");
                            message.actions[i] = $root.tencent.mobileim.structmsg.SystemMsgAction.fromObject(object.actions[i]);
                        }
                    }
                    if (object.groupCode != null)
                        if ($util.Long)
                            (message.groupCode = $util.Long.fromValue(object.groupCode)).unsigned = true;
                        else if (typeof object.groupCode === "string")
                            message.groupCode = parseInt(object.groupCode, 10);
                        else if (typeof object.groupCode === "number")
                            message.groupCode = object.groupCode;
                        else if (typeof object.groupCode === "object")
                            message.groupCode = new $util.LongBits(object.groupCode.low >>> 0, object.groupCode.high >>> 0).toNumber(true);
                    if (object.actionUin != null)
                        if ($util.Long)
                            (message.actionUin = $util.Long.fromValue(object.actionUin)).unsigned = true;
                        else if (typeof object.actionUin === "string")
                            message.actionUin = parseInt(object.actionUin, 10);
                        else if (typeof object.actionUin === "number")
                            message.actionUin = object.actionUin;
                        else if (typeof object.actionUin === "object")
                            message.actionUin = new $util.LongBits(object.actionUin.low >>> 0, object.actionUin.high >>> 0).toNumber(true);
                    if (object.groupMsgType != null)
                        message.groupMsgType = object.groupMsgType >>> 0;
                    if (object.groupInviterRole != null)
                        message.groupInviterRole = object.groupInviterRole >>> 0;
                    if (object.friendInfo != null) {
                        if (typeof object.friendInfo !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.SystemMsg.friendInfo: object expected");
                        message.friendInfo = $root.tencent.mobileim.structmsg.FriendInfo.fromObject(object.friendInfo);
                    }
                    if (object.groupInfo != null) {
                        if (typeof object.groupInfo !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.SystemMsg.groupInfo: object expected");
                        message.groupInfo = $root.tencent.mobileim.structmsg.GroupInfo.fromObject(object.groupInfo);
                    }
                    if (object.actorUin != null)
                        if ($util.Long)
                            (message.actorUin = $util.Long.fromValue(object.actorUin)).unsigned = true;
                        else if (typeof object.actorUin === "string")
                            message.actorUin = parseInt(object.actorUin, 10);
                        else if (typeof object.actorUin === "number")
                            message.actorUin = object.actorUin;
                        else if (typeof object.actorUin === "object")
                            message.actorUin = new $util.LongBits(object.actorUin.low >>> 0, object.actorUin.high >>> 0).toNumber(true);
                    if (object.msgActorDescribe != null)
                        message.msgActorDescribe = String(object.msgActorDescribe);
                    if (object.msgAdditionalList != null)
                        message.msgAdditionalList = String(object.msgAdditionalList);
                    if (object.relation != null)
                        message.relation = object.relation >>> 0;
                    if (object.reqsubtype != null)
                        message.reqsubtype = object.reqsubtype >>> 0;
                    if (object.cloneUin != null)
                        if ($util.Long)
                            (message.cloneUin = $util.Long.fromValue(object.cloneUin)).unsigned = true;
                        else if (typeof object.cloneUin === "string")
                            message.cloneUin = parseInt(object.cloneUin, 10);
                        else if (typeof object.cloneUin === "number")
                            message.cloneUin = object.cloneUin;
                        else if (typeof object.cloneUin === "object")
                            message.cloneUin = new $util.LongBits(object.cloneUin.low >>> 0, object.cloneUin.high >>> 0).toNumber(true);
                    if (object.uint64DiscussUin != null)
                        if ($util.Long)
                            (message.uint64DiscussUin = $util.Long.fromValue(object.uint64DiscussUin)).unsigned = true;
                        else if (typeof object.uint64DiscussUin === "string")
                            message.uint64DiscussUin = parseInt(object.uint64DiscussUin, 10);
                        else if (typeof object.uint64DiscussUin === "number")
                            message.uint64DiscussUin = object.uint64DiscussUin;
                        else if (typeof object.uint64DiscussUin === "object")
                            message.uint64DiscussUin = new $util.LongBits(object.uint64DiscussUin.low >>> 0, object.uint64DiscussUin.high >>> 0).toNumber(true);
                    if (object.uint64EimGroupId != null)
                        if ($util.Long)
                            (message.uint64EimGroupId = $util.Long.fromValue(object.uint64EimGroupId)).unsigned = true;
                        else if (typeof object.uint64EimGroupId === "string")
                            message.uint64EimGroupId = parseInt(object.uint64EimGroupId, 10);
                        else if (typeof object.uint64EimGroupId === "number")
                            message.uint64EimGroupId = object.uint64EimGroupId;
                        else if (typeof object.uint64EimGroupId === "object")
                            message.uint64EimGroupId = new $util.LongBits(object.uint64EimGroupId.low >>> 0, object.uint64EimGroupId.high >>> 0).toNumber(true);
                    if (object.msgInviteExtinfo != null) {
                        if (typeof object.msgInviteExtinfo !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.SystemMsg.msgInviteExtinfo: object expected");
                        message.msgInviteExtinfo = $root.tencent.mobileim.structmsg.MsgInviteExt.fromObject(object.msgInviteExtinfo);
                    }
                    if (object.msgPayGroupExtinfo != null) {
                        if (typeof object.msgPayGroupExtinfo !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.SystemMsg.msgPayGroupExtinfo: object expected");
                        message.msgPayGroupExtinfo = $root.tencent.mobileim.structmsg.MsgPayGroupExt.fromObject(object.msgPayGroupExtinfo);
                    }
                    if (object.uint32SourceFlag != null)
                        message.uint32SourceFlag = object.uint32SourceFlag >>> 0;
                    if (object.bytesGameNick != null)
                        if (typeof object.bytesGameNick === "string")
                            $util.base64.decode(object.bytesGameNick, message.bytesGameNick = $util.newBuffer($util.base64.length(object.bytesGameNick)), 0);
                        else if (object.bytesGameNick.length >= 0)
                            message.bytesGameNick = object.bytesGameNick;
                    if (object.bytesGameMsg != null)
                        if (typeof object.bytesGameMsg === "string")
                            $util.base64.decode(object.bytesGameMsg, message.bytesGameMsg = $util.newBuffer($util.base64.length(object.bytesGameMsg)), 0);
                        else if (object.bytesGameMsg.length >= 0)
                            message.bytesGameMsg = object.bytesGameMsg;
                    if (object.uint32GroupFlagext3 != null)
                        message.uint32GroupFlagext3 = object.uint32GroupFlagext3 >>> 0;
                    if (object.uint64GroupOwnerUin != null)
                        if ($util.Long)
                            (message.uint64GroupOwnerUin = $util.Long.fromValue(object.uint64GroupOwnerUin)).unsigned = true;
                        else if (typeof object.uint64GroupOwnerUin === "string")
                            message.uint64GroupOwnerUin = parseInt(object.uint64GroupOwnerUin, 10);
                        else if (typeof object.uint64GroupOwnerUin === "number")
                            message.uint64GroupOwnerUin = object.uint64GroupOwnerUin;
                        else if (typeof object.uint64GroupOwnerUin === "object")
                            message.uint64GroupOwnerUin = new $util.LongBits(object.uint64GroupOwnerUin.low >>> 0, object.uint64GroupOwnerUin.high >>> 0).toNumber(true);
                    if (object.uint32DoubtFlag != null)
                        message.uint32DoubtFlag = object.uint32DoubtFlag >>> 0;
                    if (object.bytesWarningTips != null)
                        if (typeof object.bytesWarningTips === "string")
                            $util.base64.decode(object.bytesWarningTips, message.bytesWarningTips = $util.newBuffer($util.base64.length(object.bytesWarningTips)), 0);
                        else if (object.bytesWarningTips.length >= 0)
                            message.bytesWarningTips = object.bytesWarningTips;
                    if (object.bytesNameMore != null)
                        if (typeof object.bytesNameMore === "string")
                            $util.base64.decode(object.bytesNameMore, message.bytesNameMore = $util.newBuffer($util.base64.length(object.bytesNameMore)), 0);
                        else if (object.bytesNameMore.length >= 0)
                            message.bytesNameMore = object.bytesNameMore;
                    if (object.bytesAddtion != null)
                        if (typeof object.bytesAddtion === "string")
                            $util.base64.decode(object.bytesAddtion, message.bytesAddtion = $util.newBuffer($util.base64.length(object.bytesAddtion)), 0);
                        else if (object.bytesAddtion.length >= 0)
                            message.bytesAddtion = object.bytesAddtion;
                    if (object.bytesTransparentGroupNotify != null)
                        if (typeof object.bytesTransparentGroupNotify === "string")
                            $util.base64.decode(object.bytesTransparentGroupNotify, message.bytesTransparentGroupNotify = $util.newBuffer($util.base64.length(object.bytesTransparentGroupNotify)), 0);
                        else if (object.bytesTransparentGroupNotify.length >= 0)
                            message.bytesTransparentGroupNotify = object.bytesTransparentGroupNotify;
                    if (object.reqUinFaceid != null)
                        message.reqUinFaceid = object.reqUinFaceid | 0;
                    if (object.reqUinNick != null)
                        message.reqUinNick = String(object.reqUinNick);
                    if (object.groupName != null)
                        message.groupName = String(object.groupName);
                    if (object.actionUinNick != null)
                        message.actionUinNick = String(object.actionUinNick);
                    if (object.msgQna != null)
                        message.msgQna = String(object.msgQna);
                    if (object.msgDetail != null)
                        message.msgDetail = String(object.msgDetail);
                    if (object.groupExtFlag != null)
                        message.groupExtFlag = object.groupExtFlag >>> 0;
                    if (object.actorUinNick != null)
                        message.actorUinNick = String(object.actorUinNick);
                    if (object.picUrl != null)
                        if (typeof object.picUrl === "string")
                            $util.base64.decode(object.picUrl, message.picUrl = $util.newBuffer($util.base64.length(object.picUrl)), 0);
                        else if (object.picUrl.length >= 0)
                            message.picUrl = object.picUrl;
                    if (object.cloneUinNick != null)
                        message.cloneUinNick = String(object.cloneUinNick);
                    if (object.reqUinBusinessCard != null)
                        if (typeof object.reqUinBusinessCard === "string")
                            $util.base64.decode(object.reqUinBusinessCard, message.reqUinBusinessCard = $util.newBuffer($util.base64.length(object.reqUinBusinessCard)), 0);
                        else if (object.reqUinBusinessCard.length >= 0)
                            message.reqUinBusinessCard = object.reqUinBusinessCard;
                    if (object.eimGroupIdName != null)
                        if (typeof object.eimGroupIdName === "string")
                            $util.base64.decode(object.eimGroupIdName, message.eimGroupIdName = $util.newBuffer($util.base64.length(object.eimGroupIdName)), 0);
                        else if (object.eimGroupIdName.length >= 0)
                            message.eimGroupIdName = object.eimGroupIdName;
                    if (object.reqUinPreRemark != null)
                        if (typeof object.reqUinPreRemark === "string")
                            $util.base64.decode(object.reqUinPreRemark, message.reqUinPreRemark = $util.newBuffer($util.base64.length(object.reqUinPreRemark)), 0);
                        else if (object.reqUinPreRemark.length >= 0)
                            message.reqUinPreRemark = object.reqUinPreRemark;
                    if (object.actionUinQqNick != null)
                        if (typeof object.actionUinQqNick === "string")
                            $util.base64.decode(object.actionUinQqNick, message.actionUinQqNick = $util.newBuffer($util.base64.length(object.actionUinQqNick)), 0);
                        else if (object.actionUinQqNick.length >= 0)
                            message.actionUinQqNick = object.actionUinQqNick;
                    if (object.actionUinRemark != null)
                        if (typeof object.actionUinRemark === "string")
                            $util.base64.decode(object.actionUinRemark, message.actionUinRemark = $util.newBuffer($util.base64.length(object.actionUinRemark)), 0);
                        else if (object.actionUinRemark.length >= 0)
                            message.actionUinRemark = object.actionUinRemark;
                    if (object.reqUinGender != null)
                        message.reqUinGender = object.reqUinGender >>> 0;
                    if (object.reqUinAge != null)
                        message.reqUinAge = object.reqUinAge >>> 0;
                    if (object.uint32C2cInviteJoinGroupFlag != null)
                        message.uint32C2cInviteJoinGroupFlag = object.uint32C2cInviteJoinGroupFlag >>> 0;
                    if (object.cardSwitch != null)
                        message.cardSwitch = object.cardSwitch >>> 0;
                    if (object.bytesSourceDesc != null)
                        if (typeof object.bytesSourceDesc === "string")
                            $util.base64.decode(object.bytesSourceDesc, message.bytesSourceDesc = $util.newBuffer($util.base64.length(object.bytesSourceDesc)), 0);
                        else if (object.bytesSourceDesc.length >= 0)
                            message.bytesSourceDesc = object.bytesSourceDesc;
                    if (object.uid != null)
                        message.uid = String(object.uid);
                    if (object.bytesGroupTransInfo != null)
                        if (typeof object.bytesGroupTransInfo === "string")
                            $util.base64.decode(object.bytesGroupTransInfo, message.bytesGroupTransInfo = $util.newBuffer($util.base64.length(object.bytesGroupTransInfo)), 0);
                        else if (object.bytesGroupTransInfo.length >= 0)
                            message.bytesGroupTransInfo = object.bytesGroupTransInfo;
                    return message;
                };

                /**
                 * Creates a plain object from a SystemMsg message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.SystemMsg} message SystemMsg
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                SystemMsg.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.arrays || options.defaults)
                        object.actions = [];
                    if (options.defaults) {
                        object.subType = 0;
                        object.msgTitle = "";
                        object.msgDescribe = "";
                        object.msgAdditional = "";
                        object.msgSource = "";
                        object.msgDecided = "";
                        object.srcId = 0;
                        object.subSrcId = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.groupCode = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.groupCode = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.actionUin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.actionUin = options.longs === String ? "0" : 0;
                        object.groupMsgType = 0;
                        object.groupInviterRole = 0;
                        object.friendInfo = null;
                        object.groupInfo = null;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.actorUin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.actorUin = options.longs === String ? "0" : 0;
                        object.msgActorDescribe = "";
                        object.msgAdditionalList = "";
                        object.relation = 0;
                        object.reqsubtype = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.cloneUin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.cloneUin = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.uint64DiscussUin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.uint64DiscussUin = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.uint64EimGroupId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.uint64EimGroupId = options.longs === String ? "0" : 0;
                        object.msgInviteExtinfo = null;
                        object.msgPayGroupExtinfo = null;
                        object.uint32SourceFlag = 0;
                        if (options.bytes === String)
                            object.bytesGameNick = "";
                        else {
                            object.bytesGameNick = [];
                            if (options.bytes !== Array)
                                object.bytesGameNick = $util.newBuffer(object.bytesGameNick);
                        }
                        if (options.bytes === String)
                            object.bytesGameMsg = "";
                        else {
                            object.bytesGameMsg = [];
                            if (options.bytes !== Array)
                                object.bytesGameMsg = $util.newBuffer(object.bytesGameMsg);
                        }
                        object.uint32GroupFlagext3 = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.uint64GroupOwnerUin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.uint64GroupOwnerUin = options.longs === String ? "0" : 0;
                        object.uint32DoubtFlag = 0;
                        if (options.bytes === String)
                            object.bytesWarningTips = "";
                        else {
                            object.bytesWarningTips = [];
                            if (options.bytes !== Array)
                                object.bytesWarningTips = $util.newBuffer(object.bytesWarningTips);
                        }
                        if (options.bytes === String)
                            object.bytesNameMore = "";
                        else {
                            object.bytesNameMore = [];
                            if (options.bytes !== Array)
                                object.bytesNameMore = $util.newBuffer(object.bytesNameMore);
                        }
                        if (options.bytes === String)
                            object.bytesAddtion = "";
                        else {
                            object.bytesAddtion = [];
                            if (options.bytes !== Array)
                                object.bytesAddtion = $util.newBuffer(object.bytesAddtion);
                        }
                        if (options.bytes === String)
                            object.bytesTransparentGroupNotify = "";
                        else {
                            object.bytesTransparentGroupNotify = [];
                            if (options.bytes !== Array)
                                object.bytesTransparentGroupNotify = $util.newBuffer(object.bytesTransparentGroupNotify);
                        }
                        object.reqUinFaceid = 0;
                        object.reqUinNick = "";
                        object.groupName = "";
                        object.actionUinNick = "";
                        object.msgQna = "";
                        object.msgDetail = "";
                        object.groupExtFlag = 0;
                        object.actorUinNick = "";
                        if (options.bytes === String)
                            object.picUrl = "";
                        else {
                            object.picUrl = [];
                            if (options.bytes !== Array)
                                object.picUrl = $util.newBuffer(object.picUrl);
                        }
                        object.cloneUinNick = "";
                        if (options.bytes === String)
                            object.reqUinBusinessCard = "";
                        else {
                            object.reqUinBusinessCard = [];
                            if (options.bytes !== Array)
                                object.reqUinBusinessCard = $util.newBuffer(object.reqUinBusinessCard);
                        }
                        if (options.bytes === String)
                            object.eimGroupIdName = "";
                        else {
                            object.eimGroupIdName = [];
                            if (options.bytes !== Array)
                                object.eimGroupIdName = $util.newBuffer(object.eimGroupIdName);
                        }
                        if (options.bytes === String)
                            object.reqUinPreRemark = "";
                        else {
                            object.reqUinPreRemark = [];
                            if (options.bytes !== Array)
                                object.reqUinPreRemark = $util.newBuffer(object.reqUinPreRemark);
                        }
                        if (options.bytes === String)
                            object.actionUinQqNick = "";
                        else {
                            object.actionUinQqNick = [];
                            if (options.bytes !== Array)
                                object.actionUinQqNick = $util.newBuffer(object.actionUinQqNick);
                        }
                        if (options.bytes === String)
                            object.actionUinRemark = "";
                        else {
                            object.actionUinRemark = [];
                            if (options.bytes !== Array)
                                object.actionUinRemark = $util.newBuffer(object.actionUinRemark);
                        }
                        object.reqUinGender = 0;
                        object.reqUinAge = 0;
                        object.uint32C2cInviteJoinGroupFlag = 0;
                        object.cardSwitch = 0;
                        if (options.bytes === String)
                            object.bytesSourceDesc = "";
                        else {
                            object.bytesSourceDesc = [];
                            if (options.bytes !== Array)
                                object.bytesSourceDesc = $util.newBuffer(object.bytesSourceDesc);
                        }
                        object.uid = "";
                        if (options.bytes === String)
                            object.bytesGroupTransInfo = "";
                        else {
                            object.bytesGroupTransInfo = [];
                            if (options.bytes !== Array)
                                object.bytesGroupTransInfo = $util.newBuffer(object.bytesGroupTransInfo);
                        }
                    }
                    if (message.subType != null && message.hasOwnProperty("subType"))
                        object.subType = message.subType;
                    if (message.msgTitle != null && message.hasOwnProperty("msgTitle"))
                        object.msgTitle = message.msgTitle;
                    if (message.msgDescribe != null && message.hasOwnProperty("msgDescribe"))
                        object.msgDescribe = message.msgDescribe;
                    if (message.msgAdditional != null && message.hasOwnProperty("msgAdditional"))
                        object.msgAdditional = message.msgAdditional;
                    if (message.msgSource != null && message.hasOwnProperty("msgSource"))
                        object.msgSource = message.msgSource;
                    if (message.msgDecided != null && message.hasOwnProperty("msgDecided"))
                        object.msgDecided = message.msgDecided;
                    if (message.srcId != null && message.hasOwnProperty("srcId"))
                        object.srcId = message.srcId;
                    if (message.subSrcId != null && message.hasOwnProperty("subSrcId"))
                        object.subSrcId = message.subSrcId;
                    if (message.actions && message.actions.length) {
                        object.actions = [];
                        for (let j = 0; j < message.actions.length; ++j)
                            object.actions[j] = $root.tencent.mobileim.structmsg.SystemMsgAction.toObject(message.actions[j], options);
                    }
                    if (message.groupCode != null && message.hasOwnProperty("groupCode"))
                        if (typeof message.groupCode === "number")
                            object.groupCode = options.longs === String ? String(message.groupCode) : message.groupCode;
                        else
                            object.groupCode = options.longs === String ? $util.Long.prototype.toString.call(message.groupCode) : options.longs === Number ? new $util.LongBits(message.groupCode.low >>> 0, message.groupCode.high >>> 0).toNumber(true) : message.groupCode;
                    if (message.actionUin != null && message.hasOwnProperty("actionUin"))
                        if (typeof message.actionUin === "number")
                            object.actionUin = options.longs === String ? String(message.actionUin) : message.actionUin;
                        else
                            object.actionUin = options.longs === String ? $util.Long.prototype.toString.call(message.actionUin) : options.longs === Number ? new $util.LongBits(message.actionUin.low >>> 0, message.actionUin.high >>> 0).toNumber(true) : message.actionUin;
                    if (message.groupMsgType != null && message.hasOwnProperty("groupMsgType"))
                        object.groupMsgType = message.groupMsgType;
                    if (message.groupInviterRole != null && message.hasOwnProperty("groupInviterRole"))
                        object.groupInviterRole = message.groupInviterRole;
                    if (message.friendInfo != null && message.hasOwnProperty("friendInfo"))
                        object.friendInfo = $root.tencent.mobileim.structmsg.FriendInfo.toObject(message.friendInfo, options);
                    if (message.groupInfo != null && message.hasOwnProperty("groupInfo"))
                        object.groupInfo = $root.tencent.mobileim.structmsg.GroupInfo.toObject(message.groupInfo, options);
                    if (message.actorUin != null && message.hasOwnProperty("actorUin"))
                        if (typeof message.actorUin === "number")
                            object.actorUin = options.longs === String ? String(message.actorUin) : message.actorUin;
                        else
                            object.actorUin = options.longs === String ? $util.Long.prototype.toString.call(message.actorUin) : options.longs === Number ? new $util.LongBits(message.actorUin.low >>> 0, message.actorUin.high >>> 0).toNumber(true) : message.actorUin;
                    if (message.msgActorDescribe != null && message.hasOwnProperty("msgActorDescribe"))
                        object.msgActorDescribe = message.msgActorDescribe;
                    if (message.msgAdditionalList != null && message.hasOwnProperty("msgAdditionalList"))
                        object.msgAdditionalList = message.msgAdditionalList;
                    if (message.relation != null && message.hasOwnProperty("relation"))
                        object.relation = message.relation;
                    if (message.reqsubtype != null && message.hasOwnProperty("reqsubtype"))
                        object.reqsubtype = message.reqsubtype;
                    if (message.cloneUin != null && message.hasOwnProperty("cloneUin"))
                        if (typeof message.cloneUin === "number")
                            object.cloneUin = options.longs === String ? String(message.cloneUin) : message.cloneUin;
                        else
                            object.cloneUin = options.longs === String ? $util.Long.prototype.toString.call(message.cloneUin) : options.longs === Number ? new $util.LongBits(message.cloneUin.low >>> 0, message.cloneUin.high >>> 0).toNumber(true) : message.cloneUin;
                    if (message.uint64DiscussUin != null && message.hasOwnProperty("uint64DiscussUin"))
                        if (typeof message.uint64DiscussUin === "number")
                            object.uint64DiscussUin = options.longs === String ? String(message.uint64DiscussUin) : message.uint64DiscussUin;
                        else
                            object.uint64DiscussUin = options.longs === String ? $util.Long.prototype.toString.call(message.uint64DiscussUin) : options.longs === Number ? new $util.LongBits(message.uint64DiscussUin.low >>> 0, message.uint64DiscussUin.high >>> 0).toNumber(true) : message.uint64DiscussUin;
                    if (message.uint64EimGroupId != null && message.hasOwnProperty("uint64EimGroupId"))
                        if (typeof message.uint64EimGroupId === "number")
                            object.uint64EimGroupId = options.longs === String ? String(message.uint64EimGroupId) : message.uint64EimGroupId;
                        else
                            object.uint64EimGroupId = options.longs === String ? $util.Long.prototype.toString.call(message.uint64EimGroupId) : options.longs === Number ? new $util.LongBits(message.uint64EimGroupId.low >>> 0, message.uint64EimGroupId.high >>> 0).toNumber(true) : message.uint64EimGroupId;
                    if (message.msgInviteExtinfo != null && message.hasOwnProperty("msgInviteExtinfo"))
                        object.msgInviteExtinfo = $root.tencent.mobileim.structmsg.MsgInviteExt.toObject(message.msgInviteExtinfo, options);
                    if (message.msgPayGroupExtinfo != null && message.hasOwnProperty("msgPayGroupExtinfo"))
                        object.msgPayGroupExtinfo = $root.tencent.mobileim.structmsg.MsgPayGroupExt.toObject(message.msgPayGroupExtinfo, options);
                    if (message.uint32SourceFlag != null && message.hasOwnProperty("uint32SourceFlag"))
                        object.uint32SourceFlag = message.uint32SourceFlag;
                    if (message.bytesGameNick != null && message.hasOwnProperty("bytesGameNick"))
                        object.bytesGameNick = options.bytes === String ? $util.base64.encode(message.bytesGameNick, 0, message.bytesGameNick.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesGameNick) : message.bytesGameNick;
                    if (message.bytesGameMsg != null && message.hasOwnProperty("bytesGameMsg"))
                        object.bytesGameMsg = options.bytes === String ? $util.base64.encode(message.bytesGameMsg, 0, message.bytesGameMsg.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesGameMsg) : message.bytesGameMsg;
                    if (message.uint32GroupFlagext3 != null && message.hasOwnProperty("uint32GroupFlagext3"))
                        object.uint32GroupFlagext3 = message.uint32GroupFlagext3;
                    if (message.uint64GroupOwnerUin != null && message.hasOwnProperty("uint64GroupOwnerUin"))
                        if (typeof message.uint64GroupOwnerUin === "number")
                            object.uint64GroupOwnerUin = options.longs === String ? String(message.uint64GroupOwnerUin) : message.uint64GroupOwnerUin;
                        else
                            object.uint64GroupOwnerUin = options.longs === String ? $util.Long.prototype.toString.call(message.uint64GroupOwnerUin) : options.longs === Number ? new $util.LongBits(message.uint64GroupOwnerUin.low >>> 0, message.uint64GroupOwnerUin.high >>> 0).toNumber(true) : message.uint64GroupOwnerUin;
                    if (message.uint32DoubtFlag != null && message.hasOwnProperty("uint32DoubtFlag"))
                        object.uint32DoubtFlag = message.uint32DoubtFlag;
                    if (message.bytesWarningTips != null && message.hasOwnProperty("bytesWarningTips"))
                        object.bytesWarningTips = options.bytes === String ? $util.base64.encode(message.bytesWarningTips, 0, message.bytesWarningTips.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesWarningTips) : message.bytesWarningTips;
                    if (message.bytesNameMore != null && message.hasOwnProperty("bytesNameMore"))
                        object.bytesNameMore = options.bytes === String ? $util.base64.encode(message.bytesNameMore, 0, message.bytesNameMore.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesNameMore) : message.bytesNameMore;
                    if (message.bytesAddtion != null && message.hasOwnProperty("bytesAddtion"))
                        object.bytesAddtion = options.bytes === String ? $util.base64.encode(message.bytesAddtion, 0, message.bytesAddtion.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesAddtion) : message.bytesAddtion;
                    if (message.bytesTransparentGroupNotify != null && message.hasOwnProperty("bytesTransparentGroupNotify"))
                        object.bytesTransparentGroupNotify = options.bytes === String ? $util.base64.encode(message.bytesTransparentGroupNotify, 0, message.bytesTransparentGroupNotify.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesTransparentGroupNotify) : message.bytesTransparentGroupNotify;
                    if (message.reqUinFaceid != null && message.hasOwnProperty("reqUinFaceid"))
                        object.reqUinFaceid = message.reqUinFaceid;
                    if (message.reqUinNick != null && message.hasOwnProperty("reqUinNick"))
                        object.reqUinNick = message.reqUinNick;
                    if (message.groupName != null && message.hasOwnProperty("groupName"))
                        object.groupName = message.groupName;
                    if (message.actionUinNick != null && message.hasOwnProperty("actionUinNick"))
                        object.actionUinNick = message.actionUinNick;
                    if (message.msgQna != null && message.hasOwnProperty("msgQna"))
                        object.msgQna = message.msgQna;
                    if (message.msgDetail != null && message.hasOwnProperty("msgDetail"))
                        object.msgDetail = message.msgDetail;
                    if (message.groupExtFlag != null && message.hasOwnProperty("groupExtFlag"))
                        object.groupExtFlag = message.groupExtFlag;
                    if (message.actorUinNick != null && message.hasOwnProperty("actorUinNick"))
                        object.actorUinNick = message.actorUinNick;
                    if (message.picUrl != null && message.hasOwnProperty("picUrl"))
                        object.picUrl = options.bytes === String ? $util.base64.encode(message.picUrl, 0, message.picUrl.length) : options.bytes === Array ? Array.prototype.slice.call(message.picUrl) : message.picUrl;
                    if (message.cloneUinNick != null && message.hasOwnProperty("cloneUinNick"))
                        object.cloneUinNick = message.cloneUinNick;
                    if (message.reqUinBusinessCard != null && message.hasOwnProperty("reqUinBusinessCard"))
                        object.reqUinBusinessCard = options.bytes === String ? $util.base64.encode(message.reqUinBusinessCard, 0, message.reqUinBusinessCard.length) : options.bytes === Array ? Array.prototype.slice.call(message.reqUinBusinessCard) : message.reqUinBusinessCard;
                    if (message.eimGroupIdName != null && message.hasOwnProperty("eimGroupIdName"))
                        object.eimGroupIdName = options.bytes === String ? $util.base64.encode(message.eimGroupIdName, 0, message.eimGroupIdName.length) : options.bytes === Array ? Array.prototype.slice.call(message.eimGroupIdName) : message.eimGroupIdName;
                    if (message.reqUinPreRemark != null && message.hasOwnProperty("reqUinPreRemark"))
                        object.reqUinPreRemark = options.bytes === String ? $util.base64.encode(message.reqUinPreRemark, 0, message.reqUinPreRemark.length) : options.bytes === Array ? Array.prototype.slice.call(message.reqUinPreRemark) : message.reqUinPreRemark;
                    if (message.actionUinQqNick != null && message.hasOwnProperty("actionUinQqNick"))
                        object.actionUinQqNick = options.bytes === String ? $util.base64.encode(message.actionUinQqNick, 0, message.actionUinQqNick.length) : options.bytes === Array ? Array.prototype.slice.call(message.actionUinQqNick) : message.actionUinQqNick;
                    if (message.actionUinRemark != null && message.hasOwnProperty("actionUinRemark"))
                        object.actionUinRemark = options.bytes === String ? $util.base64.encode(message.actionUinRemark, 0, message.actionUinRemark.length) : options.bytes === Array ? Array.prototype.slice.call(message.actionUinRemark) : message.actionUinRemark;
                    if (message.reqUinGender != null && message.hasOwnProperty("reqUinGender"))
                        object.reqUinGender = message.reqUinGender;
                    if (message.reqUinAge != null && message.hasOwnProperty("reqUinAge"))
                        object.reqUinAge = message.reqUinAge;
                    if (message.uint32C2cInviteJoinGroupFlag != null && message.hasOwnProperty("uint32C2cInviteJoinGroupFlag"))
                        object.uint32C2cInviteJoinGroupFlag = message.uint32C2cInviteJoinGroupFlag;
                    if (message.cardSwitch != null && message.hasOwnProperty("cardSwitch"))
                        object.cardSwitch = message.cardSwitch;
                    if (message.bytesSourceDesc != null && message.hasOwnProperty("bytesSourceDesc"))
                        object.bytesSourceDesc = options.bytes === String ? $util.base64.encode(message.bytesSourceDesc, 0, message.bytesSourceDesc.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesSourceDesc) : message.bytesSourceDesc;
                    if (message.uid != null && message.hasOwnProperty("uid"))
                        object.uid = message.uid;
                    if (message.bytesGroupTransInfo != null && message.hasOwnProperty("bytesGroupTransInfo"))
                        object.bytesGroupTransInfo = options.bytes === String ? $util.base64.encode(message.bytesGroupTransInfo, 0, message.bytesGroupTransInfo.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesGroupTransInfo) : message.bytesGroupTransInfo;
                    return object;
                };

                /**
                 * Converts this SystemMsg to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                SystemMsg.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for SystemMsg
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.SystemMsg
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                SystemMsg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.SystemMsg";
                };

                return SystemMsg;
            })();

            structmsg.RspHead = (function() {

                /**
                 * Properties of a RspHead.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IRspHead
                 * @property {number|null} [result] RspHead result
                 * @property {string|null} [msgFail] RspHead msgFail
                 */

                /**
                 * Constructs a new RspHead.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a RspHead.
                 * @implements IRspHead
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IRspHead=} [properties] Properties to set
                 */
                function RspHead(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * RspHead result.
                 * @member {number} result
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @instance
                 */
                RspHead.prototype.result = 0;

                /**
                 * RspHead msgFail.
                 * @member {string} msgFail
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @instance
                 */
                RspHead.prototype.msgFail = "";

                /**
                 * Creates a new RspHead instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspHead=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.RspHead} RspHead instance
                 */
                RspHead.create = function create(properties) {
                    return new RspHead(properties);
                };

                /**
                 * Encodes the specified RspHead message. Does not implicitly {@link tencent.mobileim.structmsg.RspHead.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspHead} message RspHead message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspHead.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.result != null && Object.hasOwnProperty.call(message, "result"))
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.result);
                    if (message.msgFail != null && Object.hasOwnProperty.call(message, "msgFail"))
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.msgFail);
                    return writer;
                };

                /**
                 * Encodes the specified RspHead message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspHead.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspHead} message RspHead message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspHead.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a RspHead message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.RspHead} RspHead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspHead.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.RspHead();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.result = reader.int32();
                                break;
                            }
                        case 2: {
                                message.msgFail = reader.string();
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
                 * Decodes a RspHead message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.RspHead} RspHead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspHead.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a RspHead message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                RspHead.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.result != null && message.hasOwnProperty("result"))
                        if (!$util.isInteger(message.result))
                            return "result: integer expected";
                    if (message.msgFail != null && message.hasOwnProperty("msgFail"))
                        if (!$util.isString(message.msgFail))
                            return "msgFail: string expected";
                    return null;
                };

                /**
                 * Creates a RspHead message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.RspHead} RspHead
                 */
                RspHead.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.RspHead)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.RspHead();
                    if (object.result != null)
                        message.result = object.result | 0;
                    if (object.msgFail != null)
                        message.msgFail = String(object.msgFail);
                    return message;
                };

                /**
                 * Creates a plain object from a RspHead message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @static
                 * @param {tencent.mobileim.structmsg.RspHead} message RspHead
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                RspHead.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.result = 0;
                        object.msgFail = "";
                    }
                    if (message.result != null && message.hasOwnProperty("result"))
                        object.result = message.result;
                    if (message.msgFail != null && message.hasOwnProperty("msgFail"))
                        object.msgFail = message.msgFail;
                    return object;
                };

                /**
                 * Converts this RspHead to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                RspHead.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for RspHead
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.RspHead
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                RspHead.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.RspHead";
                };

                return RspHead;
            })();

            structmsg.ReqSystemMsg = (function() {

                /**
                 * Properties of a ReqSystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IReqSystemMsg
                 * @property {number|null} [msgNum] ReqSystemMsg msgNum
                 * @property {number|Long|null} [latestFriendSeq] ReqSystemMsg latestFriendSeq
                 * @property {number|Long|null} [latestGroupSeq] ReqSystemMsg latestGroupSeq
                 * @property {number|null} [version] ReqSystemMsg version
                 * @property {number|null} [language] ReqSystemMsg language
                 */

                /**
                 * Constructs a new ReqSystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a ReqSystemMsg.
                 * @implements IReqSystemMsg
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IReqSystemMsg=} [properties] Properties to set
                 */
                function ReqSystemMsg(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * ReqSystemMsg msgNum.
                 * @member {number} msgNum
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @instance
                 */
                ReqSystemMsg.prototype.msgNum = 0;

                /**
                 * ReqSystemMsg latestFriendSeq.
                 * @member {number|Long} latestFriendSeq
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @instance
                 */
                ReqSystemMsg.prototype.latestFriendSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqSystemMsg latestGroupSeq.
                 * @member {number|Long} latestGroupSeq
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @instance
                 */
                ReqSystemMsg.prototype.latestGroupSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqSystemMsg version.
                 * @member {number} version
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @instance
                 */
                ReqSystemMsg.prototype.version = 0;

                /**
                 * ReqSystemMsg language.
                 * @member {number} language
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @instance
                 */
                ReqSystemMsg.prototype.language = 0;

                /**
                 * Creates a new ReqSystemMsg instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsg=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsg} ReqSystemMsg instance
                 */
                ReqSystemMsg.create = function create(properties) {
                    return new ReqSystemMsg(properties);
                };

                /**
                 * Encodes the specified ReqSystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsg.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsg} message ReqSystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqSystemMsg.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.msgNum != null && Object.hasOwnProperty.call(message, "msgNum"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.msgNum);
                    if (message.latestFriendSeq != null && Object.hasOwnProperty.call(message, "latestFriendSeq"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.latestFriendSeq);
                    if (message.latestGroupSeq != null && Object.hasOwnProperty.call(message, "latestGroupSeq"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.latestGroupSeq);
                    if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                        writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.version);
                    if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                        writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.language);
                    return writer;
                };

                /**
                 * Encodes the specified ReqSystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsg.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsg} message ReqSystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqSystemMsg.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a ReqSystemMsg message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsg} ReqSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqSystemMsg.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.ReqSystemMsg();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.msgNum = reader.uint32();
                                break;
                            }
                        case 2: {
                                message.latestFriendSeq = reader.uint64();
                                break;
                            }
                        case 3: {
                                message.latestGroupSeq = reader.uint64();
                                break;
                            }
                        case 4: {
                                message.version = reader.uint32();
                                break;
                            }
                        case 5: {
                                message.language = reader.uint32();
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
                 * Decodes a ReqSystemMsg message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsg} ReqSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqSystemMsg.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a ReqSystemMsg message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ReqSystemMsg.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.msgNum != null && message.hasOwnProperty("msgNum"))
                        if (!$util.isInteger(message.msgNum))
                            return "msgNum: integer expected";
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (!$util.isInteger(message.latestFriendSeq) && !(message.latestFriendSeq && $util.isInteger(message.latestFriendSeq.low) && $util.isInteger(message.latestFriendSeq.high)))
                            return "latestFriendSeq: integer|Long expected";
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (!$util.isInteger(message.latestGroupSeq) && !(message.latestGroupSeq && $util.isInteger(message.latestGroupSeq.low) && $util.isInteger(message.latestGroupSeq.high)))
                            return "latestGroupSeq: integer|Long expected";
                    if (message.version != null && message.hasOwnProperty("version"))
                        if (!$util.isInteger(message.version))
                            return "version: integer expected";
                    if (message.language != null && message.hasOwnProperty("language"))
                        if (!$util.isInteger(message.language))
                            return "language: integer expected";
                    return null;
                };

                /**
                 * Creates a ReqSystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsg} ReqSystemMsg
                 */
                ReqSystemMsg.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.ReqSystemMsg)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.ReqSystemMsg();
                    if (object.msgNum != null)
                        message.msgNum = object.msgNum >>> 0;
                    if (object.latestFriendSeq != null)
                        if ($util.Long)
                            (message.latestFriendSeq = $util.Long.fromValue(object.latestFriendSeq)).unsigned = true;
                        else if (typeof object.latestFriendSeq === "string")
                            message.latestFriendSeq = parseInt(object.latestFriendSeq, 10);
                        else if (typeof object.latestFriendSeq === "number")
                            message.latestFriendSeq = object.latestFriendSeq;
                        else if (typeof object.latestFriendSeq === "object")
                            message.latestFriendSeq = new $util.LongBits(object.latestFriendSeq.low >>> 0, object.latestFriendSeq.high >>> 0).toNumber(true);
                    if (object.latestGroupSeq != null)
                        if ($util.Long)
                            (message.latestGroupSeq = $util.Long.fromValue(object.latestGroupSeq)).unsigned = true;
                        else if (typeof object.latestGroupSeq === "string")
                            message.latestGroupSeq = parseInt(object.latestGroupSeq, 10);
                        else if (typeof object.latestGroupSeq === "number")
                            message.latestGroupSeq = object.latestGroupSeq;
                        else if (typeof object.latestGroupSeq === "object")
                            message.latestGroupSeq = new $util.LongBits(object.latestGroupSeq.low >>> 0, object.latestGroupSeq.high >>> 0).toNumber(true);
                    if (object.version != null)
                        message.version = object.version >>> 0;
                    if (object.language != null)
                        message.language = object.language >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a ReqSystemMsg message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.ReqSystemMsg} message ReqSystemMsg
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ReqSystemMsg.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.msgNum = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestFriendSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestFriendSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestGroupSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestGroupSeq = options.longs === String ? "0" : 0;
                        object.version = 0;
                        object.language = 0;
                    }
                    if (message.msgNum != null && message.hasOwnProperty("msgNum"))
                        object.msgNum = message.msgNum;
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (typeof message.latestFriendSeq === "number")
                            object.latestFriendSeq = options.longs === String ? String(message.latestFriendSeq) : message.latestFriendSeq;
                        else
                            object.latestFriendSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestFriendSeq) : options.longs === Number ? new $util.LongBits(message.latestFriendSeq.low >>> 0, message.latestFriendSeq.high >>> 0).toNumber(true) : message.latestFriendSeq;
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (typeof message.latestGroupSeq === "number")
                            object.latestGroupSeq = options.longs === String ? String(message.latestGroupSeq) : message.latestGroupSeq;
                        else
                            object.latestGroupSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestGroupSeq) : options.longs === Number ? new $util.LongBits(message.latestGroupSeq.low >>> 0, message.latestGroupSeq.high >>> 0).toNumber(true) : message.latestGroupSeq;
                    if (message.version != null && message.hasOwnProperty("version"))
                        object.version = message.version;
                    if (message.language != null && message.hasOwnProperty("language"))
                        object.language = message.language;
                    return object;
                };

                /**
                 * Converts this ReqSystemMsg to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ReqSystemMsg.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for ReqSystemMsg
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsg
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                ReqSystemMsg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.ReqSystemMsg";
                };

                return ReqSystemMsg;
            })();

            structmsg.RspSystemMsg = (function() {

                /**
                 * Properties of a RspSystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IRspSystemMsg
                 * @property {tencent.mobileim.structmsg.IRspHead|null} [head] RspSystemMsg head
                 * @property {Array.<tencent.mobileim.structmsg.IStructMsg>|null} [msgs] RspSystemMsg msgs
                 * @property {number|null} [unreadCount] RspSystemMsg unreadCount
                 * @property {number|Long|null} [latestFriendSeq] RspSystemMsg latestFriendSeq
                 * @property {number|Long|null} [latestGroupSeq] RspSystemMsg latestGroupSeq
                 * @property {number|Long|null} [followingFriendSeq] RspSystemMsg followingFriendSeq
                 * @property {number|Long|null} [followingGroupSeq] RspSystemMsg followingGroupSeq
                 * @property {string|null} [msgDisplay] RspSystemMsg msgDisplay
                 */

                /**
                 * Constructs a new RspSystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a RspSystemMsg.
                 * @implements IRspSystemMsg
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IRspSystemMsg=} [properties] Properties to set
                 */
                function RspSystemMsg(properties) {
                    this.msgs = [];
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * RspSystemMsg head.
                 * @member {tencent.mobileim.structmsg.IRspHead|null|undefined} head
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @instance
                 */
                RspSystemMsg.prototype.head = null;

                /**
                 * RspSystemMsg msgs.
                 * @member {Array.<tencent.mobileim.structmsg.IStructMsg>} msgs
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @instance
                 */
                RspSystemMsg.prototype.msgs = $util.emptyArray;

                /**
                 * RspSystemMsg unreadCount.
                 * @member {number} unreadCount
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @instance
                 */
                RspSystemMsg.prototype.unreadCount = 0;

                /**
                 * RspSystemMsg latestFriendSeq.
                 * @member {number|Long} latestFriendSeq
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @instance
                 */
                RspSystemMsg.prototype.latestFriendSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspSystemMsg latestGroupSeq.
                 * @member {number|Long} latestGroupSeq
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @instance
                 */
                RspSystemMsg.prototype.latestGroupSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspSystemMsg followingFriendSeq.
                 * @member {number|Long} followingFriendSeq
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @instance
                 */
                RspSystemMsg.prototype.followingFriendSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspSystemMsg followingGroupSeq.
                 * @member {number|Long} followingGroupSeq
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @instance
                 */
                RspSystemMsg.prototype.followingGroupSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspSystemMsg msgDisplay.
                 * @member {string} msgDisplay
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @instance
                 */
                RspSystemMsg.prototype.msgDisplay = "";

                /**
                 * Creates a new RspSystemMsg instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsg=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.RspSystemMsg} RspSystemMsg instance
                 */
                RspSystemMsg.create = function create(properties) {
                    return new RspSystemMsg(properties);
                };

                /**
                 * Encodes the specified RspSystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsg.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsg} message RspSystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspSystemMsg.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                        $root.tencent.mobileim.structmsg.RspHead.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                    if (message.msgs != null && message.msgs.length)
                        for (let i = 0; i < message.msgs.length; ++i)
                            $root.tencent.mobileim.structmsg.StructMsg.encode(message.msgs[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
                    if (message.unreadCount != null && Object.hasOwnProperty.call(message, "unreadCount"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.unreadCount);
                    if (message.latestFriendSeq != null && Object.hasOwnProperty.call(message, "latestFriendSeq"))
                        writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.latestFriendSeq);
                    if (message.latestGroupSeq != null && Object.hasOwnProperty.call(message, "latestGroupSeq"))
                        writer.uint32(/* id 5, wireType 0 =*/40).uint64(message.latestGroupSeq);
                    if (message.followingFriendSeq != null && Object.hasOwnProperty.call(message, "followingFriendSeq"))
                        writer.uint32(/* id 6, wireType 0 =*/48).uint64(message.followingFriendSeq);
                    if (message.followingGroupSeq != null && Object.hasOwnProperty.call(message, "followingGroupSeq"))
                        writer.uint32(/* id 7, wireType 0 =*/56).uint64(message.followingGroupSeq);
                    if (message.msgDisplay != null && Object.hasOwnProperty.call(message, "msgDisplay"))
                        writer.uint32(/* id 8, wireType 2 =*/66).string(message.msgDisplay);
                    return writer;
                };

                /**
                 * Encodes the specified RspSystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsg.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsg} message RspSystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspSystemMsg.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a RspSystemMsg message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.RspSystemMsg} RspSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspSystemMsg.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.RspSystemMsg();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.head = $root.tencent.mobileim.structmsg.RspHead.decode(reader, reader.uint32());
                                break;
                            }
                        case 2: {
                                if (!(message.msgs && message.msgs.length))
                                    message.msgs = [];
                                message.msgs.push($root.tencent.mobileim.structmsg.StructMsg.decode(reader, reader.uint32()));
                                break;
                            }
                        case 3: {
                                message.unreadCount = reader.uint32();
                                break;
                            }
                        case 4: {
                                message.latestFriendSeq = reader.uint64();
                                break;
                            }
                        case 5: {
                                message.latestGroupSeq = reader.uint64();
                                break;
                            }
                        case 6: {
                                message.followingFriendSeq = reader.uint64();
                                break;
                            }
                        case 7: {
                                message.followingGroupSeq = reader.uint64();
                                break;
                            }
                        case 8: {
                                message.msgDisplay = reader.string();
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
                 * Decodes a RspSystemMsg message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.RspSystemMsg} RspSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspSystemMsg.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a RspSystemMsg message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                RspSystemMsg.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.head != null && message.hasOwnProperty("head")) {
                        let error = $root.tencent.mobileim.structmsg.RspHead.verify(message.head);
                        if (error)
                            return "head." + error;
                    }
                    if (message.msgs != null && message.hasOwnProperty("msgs")) {
                        if (!Array.isArray(message.msgs))
                            return "msgs: array expected";
                        for (let i = 0; i < message.msgs.length; ++i) {
                            let error = $root.tencent.mobileim.structmsg.StructMsg.verify(message.msgs[i]);
                            if (error)
                                return "msgs." + error;
                        }
                    }
                    if (message.unreadCount != null && message.hasOwnProperty("unreadCount"))
                        if (!$util.isInteger(message.unreadCount))
                            return "unreadCount: integer expected";
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (!$util.isInteger(message.latestFriendSeq) && !(message.latestFriendSeq && $util.isInteger(message.latestFriendSeq.low) && $util.isInteger(message.latestFriendSeq.high)))
                            return "latestFriendSeq: integer|Long expected";
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (!$util.isInteger(message.latestGroupSeq) && !(message.latestGroupSeq && $util.isInteger(message.latestGroupSeq.low) && $util.isInteger(message.latestGroupSeq.high)))
                            return "latestGroupSeq: integer|Long expected";
                    if (message.followingFriendSeq != null && message.hasOwnProperty("followingFriendSeq"))
                        if (!$util.isInteger(message.followingFriendSeq) && !(message.followingFriendSeq && $util.isInteger(message.followingFriendSeq.low) && $util.isInteger(message.followingFriendSeq.high)))
                            return "followingFriendSeq: integer|Long expected";
                    if (message.followingGroupSeq != null && message.hasOwnProperty("followingGroupSeq"))
                        if (!$util.isInteger(message.followingGroupSeq) && !(message.followingGroupSeq && $util.isInteger(message.followingGroupSeq.low) && $util.isInteger(message.followingGroupSeq.high)))
                            return "followingGroupSeq: integer|Long expected";
                    if (message.msgDisplay != null && message.hasOwnProperty("msgDisplay"))
                        if (!$util.isString(message.msgDisplay))
                            return "msgDisplay: string expected";
                    return null;
                };

                /**
                 * Creates a RspSystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.RspSystemMsg} RspSystemMsg
                 */
                RspSystemMsg.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.RspSystemMsg)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.RspSystemMsg();
                    if (object.head != null) {
                        if (typeof object.head !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.RspSystemMsg.head: object expected");
                        message.head = $root.tencent.mobileim.structmsg.RspHead.fromObject(object.head);
                    }
                    if (object.msgs) {
                        if (!Array.isArray(object.msgs))
                            throw TypeError(".tencent.mobileim.structmsg.RspSystemMsg.msgs: array expected");
                        message.msgs = [];
                        for (let i = 0; i < object.msgs.length; ++i) {
                            if (typeof object.msgs[i] !== "object")
                                throw TypeError(".tencent.mobileim.structmsg.RspSystemMsg.msgs: object expected");
                            message.msgs[i] = $root.tencent.mobileim.structmsg.StructMsg.fromObject(object.msgs[i]);
                        }
                    }
                    if (object.unreadCount != null)
                        message.unreadCount = object.unreadCount >>> 0;
                    if (object.latestFriendSeq != null)
                        if ($util.Long)
                            (message.latestFriendSeq = $util.Long.fromValue(object.latestFriendSeq)).unsigned = true;
                        else if (typeof object.latestFriendSeq === "string")
                            message.latestFriendSeq = parseInt(object.latestFriendSeq, 10);
                        else if (typeof object.latestFriendSeq === "number")
                            message.latestFriendSeq = object.latestFriendSeq;
                        else if (typeof object.latestFriendSeq === "object")
                            message.latestFriendSeq = new $util.LongBits(object.latestFriendSeq.low >>> 0, object.latestFriendSeq.high >>> 0).toNumber(true);
                    if (object.latestGroupSeq != null)
                        if ($util.Long)
                            (message.latestGroupSeq = $util.Long.fromValue(object.latestGroupSeq)).unsigned = true;
                        else if (typeof object.latestGroupSeq === "string")
                            message.latestGroupSeq = parseInt(object.latestGroupSeq, 10);
                        else if (typeof object.latestGroupSeq === "number")
                            message.latestGroupSeq = object.latestGroupSeq;
                        else if (typeof object.latestGroupSeq === "object")
                            message.latestGroupSeq = new $util.LongBits(object.latestGroupSeq.low >>> 0, object.latestGroupSeq.high >>> 0).toNumber(true);
                    if (object.followingFriendSeq != null)
                        if ($util.Long)
                            (message.followingFriendSeq = $util.Long.fromValue(object.followingFriendSeq)).unsigned = true;
                        else if (typeof object.followingFriendSeq === "string")
                            message.followingFriendSeq = parseInt(object.followingFriendSeq, 10);
                        else if (typeof object.followingFriendSeq === "number")
                            message.followingFriendSeq = object.followingFriendSeq;
                        else if (typeof object.followingFriendSeq === "object")
                            message.followingFriendSeq = new $util.LongBits(object.followingFriendSeq.low >>> 0, object.followingFriendSeq.high >>> 0).toNumber(true);
                    if (object.followingGroupSeq != null)
                        if ($util.Long)
                            (message.followingGroupSeq = $util.Long.fromValue(object.followingGroupSeq)).unsigned = true;
                        else if (typeof object.followingGroupSeq === "string")
                            message.followingGroupSeq = parseInt(object.followingGroupSeq, 10);
                        else if (typeof object.followingGroupSeq === "number")
                            message.followingGroupSeq = object.followingGroupSeq;
                        else if (typeof object.followingGroupSeq === "object")
                            message.followingGroupSeq = new $util.LongBits(object.followingGroupSeq.low >>> 0, object.followingGroupSeq.high >>> 0).toNumber(true);
                    if (object.msgDisplay != null)
                        message.msgDisplay = String(object.msgDisplay);
                    return message;
                };

                /**
                 * Creates a plain object from a RspSystemMsg message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.RspSystemMsg} message RspSystemMsg
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                RspSystemMsg.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.arrays || options.defaults)
                        object.msgs = [];
                    if (options.defaults) {
                        object.head = null;
                        object.unreadCount = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestFriendSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestFriendSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestGroupSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestGroupSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.followingFriendSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.followingFriendSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.followingGroupSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.followingGroupSeq = options.longs === String ? "0" : 0;
                        object.msgDisplay = "";
                    }
                    if (message.head != null && message.hasOwnProperty("head"))
                        object.head = $root.tencent.mobileim.structmsg.RspHead.toObject(message.head, options);
                    if (message.msgs && message.msgs.length) {
                        object.msgs = [];
                        for (let j = 0; j < message.msgs.length; ++j)
                            object.msgs[j] = $root.tencent.mobileim.structmsg.StructMsg.toObject(message.msgs[j], options);
                    }
                    if (message.unreadCount != null && message.hasOwnProperty("unreadCount"))
                        object.unreadCount = message.unreadCount;
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (typeof message.latestFriendSeq === "number")
                            object.latestFriendSeq = options.longs === String ? String(message.latestFriendSeq) : message.latestFriendSeq;
                        else
                            object.latestFriendSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestFriendSeq) : options.longs === Number ? new $util.LongBits(message.latestFriendSeq.low >>> 0, message.latestFriendSeq.high >>> 0).toNumber(true) : message.latestFriendSeq;
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (typeof message.latestGroupSeq === "number")
                            object.latestGroupSeq = options.longs === String ? String(message.latestGroupSeq) : message.latestGroupSeq;
                        else
                            object.latestGroupSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestGroupSeq) : options.longs === Number ? new $util.LongBits(message.latestGroupSeq.low >>> 0, message.latestGroupSeq.high >>> 0).toNumber(true) : message.latestGroupSeq;
                    if (message.followingFriendSeq != null && message.hasOwnProperty("followingFriendSeq"))
                        if (typeof message.followingFriendSeq === "number")
                            object.followingFriendSeq = options.longs === String ? String(message.followingFriendSeq) : message.followingFriendSeq;
                        else
                            object.followingFriendSeq = options.longs === String ? $util.Long.prototype.toString.call(message.followingFriendSeq) : options.longs === Number ? new $util.LongBits(message.followingFriendSeq.low >>> 0, message.followingFriendSeq.high >>> 0).toNumber(true) : message.followingFriendSeq;
                    if (message.followingGroupSeq != null && message.hasOwnProperty("followingGroupSeq"))
                        if (typeof message.followingGroupSeq === "number")
                            object.followingGroupSeq = options.longs === String ? String(message.followingGroupSeq) : message.followingGroupSeq;
                        else
                            object.followingGroupSeq = options.longs === String ? $util.Long.prototype.toString.call(message.followingGroupSeq) : options.longs === Number ? new $util.LongBits(message.followingGroupSeq.low >>> 0, message.followingGroupSeq.high >>> 0).toNumber(true) : message.followingGroupSeq;
                    if (message.msgDisplay != null && message.hasOwnProperty("msgDisplay"))
                        object.msgDisplay = message.msgDisplay;
                    return object;
                };

                /**
                 * Converts this RspSystemMsg to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                RspSystemMsg.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for RspSystemMsg
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.RspSystemMsg
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                RspSystemMsg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.RspSystemMsg";
                };

                return RspSystemMsg;
            })();

            structmsg.FlagInfo = (function() {

                /**
                 * Properties of a FlagInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IFlagInfo
                 * @property {number|null} [GrpMsg_Kick_Admin] FlagInfo GrpMsg_Kick_Admin
                 * @property {number|null} [GrpMsg_HiddenGrp] FlagInfo GrpMsg_HiddenGrp
                 * @property {number|null} [GrpMsg_WordingDown] FlagInfo GrpMsg_WordingDown
                 * @property {number|null} [FrdMsg_GetBusiCard] FlagInfo FrdMsg_GetBusiCard
                 * @property {number|null} [GrpMsg_GetOfficialAccount] FlagInfo GrpMsg_GetOfficialAccount
                 * @property {number|null} [GrpMsg_GetPayInGroup] FlagInfo GrpMsg_GetPayInGroup
                 * @property {number|null} [FrdMsg_Discuss2ManyChat] FlagInfo FrdMsg_Discuss2ManyChat
                 * @property {number|null} [GrpMsg_NotAllowJoinGrp_InviteNotFrd] FlagInfo GrpMsg_NotAllowJoinGrp_InviteNotFrd
                 * @property {number|null} [FrdMsg_NeedWaitingMsg] FlagInfo FrdMsg_NeedWaitingMsg
                 * @property {number|null} [FrdMsgUint32NeedAllUnreadMsg] FlagInfo FrdMsgUint32NeedAllUnreadMsg
                 * @property {number|null} [GrpMsg_NeedAutoAdminWording] FlagInfo GrpMsg_NeedAutoAdminWording
                 * @property {number|null} [GrpMsgGetTransferGroupMsgFlag] FlagInfo GrpMsgGetTransferGroupMsgFlag
                 * @property {number|null} [GrpMsgGetQuitPayGroupMsgFlag] FlagInfo GrpMsgGetQuitPayGroupMsgFlag
                 * @property {number|null} [GrpMsgSupportInviteAutoJoin] FlagInfo GrpMsgSupportInviteAutoJoin
                 * @property {number|null} [GrpMsgMaskInviteAutoJoin] FlagInfo GrpMsgMaskInviteAutoJoin
                 * @property {number|null} [GrpMsg_GetDisbandedByAdmin] FlagInfo GrpMsg_GetDisbandedByAdmin
                 * @property {number|null} [GrpMsg_GetC2cInviteJoinGroup] FlagInfo GrpMsg_GetC2cInviteJoinGroup
                 */

                /**
                 * Constructs a new FlagInfo.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a FlagInfo.
                 * @implements IFlagInfo
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IFlagInfo=} [properties] Properties to set
                 */
                function FlagInfo(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * FlagInfo GrpMsg_Kick_Admin.
                 * @member {number} GrpMsg_Kick_Admin
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsg_Kick_Admin = 0;

                /**
                 * FlagInfo GrpMsg_HiddenGrp.
                 * @member {number} GrpMsg_HiddenGrp
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsg_HiddenGrp = 0;

                /**
                 * FlagInfo GrpMsg_WordingDown.
                 * @member {number} GrpMsg_WordingDown
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsg_WordingDown = 0;

                /**
                 * FlagInfo FrdMsg_GetBusiCard.
                 * @member {number} FrdMsg_GetBusiCard
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.FrdMsg_GetBusiCard = 0;

                /**
                 * FlagInfo GrpMsg_GetOfficialAccount.
                 * @member {number} GrpMsg_GetOfficialAccount
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsg_GetOfficialAccount = 0;

                /**
                 * FlagInfo GrpMsg_GetPayInGroup.
                 * @member {number} GrpMsg_GetPayInGroup
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsg_GetPayInGroup = 0;

                /**
                 * FlagInfo FrdMsg_Discuss2ManyChat.
                 * @member {number} FrdMsg_Discuss2ManyChat
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.FrdMsg_Discuss2ManyChat = 0;

                /**
                 * FlagInfo GrpMsg_NotAllowJoinGrp_InviteNotFrd.
                 * @member {number} GrpMsg_NotAllowJoinGrp_InviteNotFrd
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsg_NotAllowJoinGrp_InviteNotFrd = 0;

                /**
                 * FlagInfo FrdMsg_NeedWaitingMsg.
                 * @member {number} FrdMsg_NeedWaitingMsg
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.FrdMsg_NeedWaitingMsg = 0;

                /**
                 * FlagInfo FrdMsgUint32NeedAllUnreadMsg.
                 * @member {number} FrdMsgUint32NeedAllUnreadMsg
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.FrdMsgUint32NeedAllUnreadMsg = 0;

                /**
                 * FlagInfo GrpMsg_NeedAutoAdminWording.
                 * @member {number} GrpMsg_NeedAutoAdminWording
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsg_NeedAutoAdminWording = 0;

                /**
                 * FlagInfo GrpMsgGetTransferGroupMsgFlag.
                 * @member {number} GrpMsgGetTransferGroupMsgFlag
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsgGetTransferGroupMsgFlag = 0;

                /**
                 * FlagInfo GrpMsgGetQuitPayGroupMsgFlag.
                 * @member {number} GrpMsgGetQuitPayGroupMsgFlag
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsgGetQuitPayGroupMsgFlag = 0;

                /**
                 * FlagInfo GrpMsgSupportInviteAutoJoin.
                 * @member {number} GrpMsgSupportInviteAutoJoin
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsgSupportInviteAutoJoin = 0;

                /**
                 * FlagInfo GrpMsgMaskInviteAutoJoin.
                 * @member {number} GrpMsgMaskInviteAutoJoin
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsgMaskInviteAutoJoin = 0;

                /**
                 * FlagInfo GrpMsg_GetDisbandedByAdmin.
                 * @member {number} GrpMsg_GetDisbandedByAdmin
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsg_GetDisbandedByAdmin = 0;

                /**
                 * FlagInfo GrpMsg_GetC2cInviteJoinGroup.
                 * @member {number} GrpMsg_GetC2cInviteJoinGroup
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 */
                FlagInfo.prototype.GrpMsg_GetC2cInviteJoinGroup = 0;

                /**
                 * Creates a new FlagInfo instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IFlagInfo=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.FlagInfo} FlagInfo instance
                 */
                FlagInfo.create = function create(properties) {
                    return new FlagInfo(properties);
                };

                /**
                 * Encodes the specified FlagInfo message. Does not implicitly {@link tencent.mobileim.structmsg.FlagInfo.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IFlagInfo} message FlagInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                FlagInfo.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.GrpMsg_Kick_Admin != null && Object.hasOwnProperty.call(message, "GrpMsg_Kick_Admin"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.GrpMsg_Kick_Admin);
                    if (message.GrpMsg_HiddenGrp != null && Object.hasOwnProperty.call(message, "GrpMsg_HiddenGrp"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.GrpMsg_HiddenGrp);
                    if (message.GrpMsg_WordingDown != null && Object.hasOwnProperty.call(message, "GrpMsg_WordingDown"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.GrpMsg_WordingDown);
                    if (message.FrdMsg_GetBusiCard != null && Object.hasOwnProperty.call(message, "FrdMsg_GetBusiCard"))
                        writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.FrdMsg_GetBusiCard);
                    if (message.GrpMsg_GetOfficialAccount != null && Object.hasOwnProperty.call(message, "GrpMsg_GetOfficialAccount"))
                        writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.GrpMsg_GetOfficialAccount);
                    if (message.GrpMsg_GetPayInGroup != null && Object.hasOwnProperty.call(message, "GrpMsg_GetPayInGroup"))
                        writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.GrpMsg_GetPayInGroup);
                    if (message.FrdMsg_Discuss2ManyChat != null && Object.hasOwnProperty.call(message, "FrdMsg_Discuss2ManyChat"))
                        writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.FrdMsg_Discuss2ManyChat);
                    if (message.GrpMsg_NotAllowJoinGrp_InviteNotFrd != null && Object.hasOwnProperty.call(message, "GrpMsg_NotAllowJoinGrp_InviteNotFrd"))
                        writer.uint32(/* id 8, wireType 0 =*/64).uint32(message.GrpMsg_NotAllowJoinGrp_InviteNotFrd);
                    if (message.FrdMsg_NeedWaitingMsg != null && Object.hasOwnProperty.call(message, "FrdMsg_NeedWaitingMsg"))
                        writer.uint32(/* id 9, wireType 0 =*/72).uint32(message.FrdMsg_NeedWaitingMsg);
                    if (message.FrdMsgUint32NeedAllUnreadMsg != null && Object.hasOwnProperty.call(message, "FrdMsgUint32NeedAllUnreadMsg"))
                        writer.uint32(/* id 10, wireType 0 =*/80).uint32(message.FrdMsgUint32NeedAllUnreadMsg);
                    if (message.GrpMsg_NeedAutoAdminWording != null && Object.hasOwnProperty.call(message, "GrpMsg_NeedAutoAdminWording"))
                        writer.uint32(/* id 11, wireType 0 =*/88).uint32(message.GrpMsg_NeedAutoAdminWording);
                    if (message.GrpMsgGetTransferGroupMsgFlag != null && Object.hasOwnProperty.call(message, "GrpMsgGetTransferGroupMsgFlag"))
                        writer.uint32(/* id 12, wireType 0 =*/96).uint32(message.GrpMsgGetTransferGroupMsgFlag);
                    if (message.GrpMsgGetQuitPayGroupMsgFlag != null && Object.hasOwnProperty.call(message, "GrpMsgGetQuitPayGroupMsgFlag"))
                        writer.uint32(/* id 13, wireType 0 =*/104).uint32(message.GrpMsgGetQuitPayGroupMsgFlag);
                    if (message.GrpMsgSupportInviteAutoJoin != null && Object.hasOwnProperty.call(message, "GrpMsgSupportInviteAutoJoin"))
                        writer.uint32(/* id 14, wireType 0 =*/112).uint32(message.GrpMsgSupportInviteAutoJoin);
                    if (message.GrpMsgMaskInviteAutoJoin != null && Object.hasOwnProperty.call(message, "GrpMsgMaskInviteAutoJoin"))
                        writer.uint32(/* id 15, wireType 0 =*/120).uint32(message.GrpMsgMaskInviteAutoJoin);
                    if (message.GrpMsg_GetDisbandedByAdmin != null && Object.hasOwnProperty.call(message, "GrpMsg_GetDisbandedByAdmin"))
                        writer.uint32(/* id 16, wireType 0 =*/128).uint32(message.GrpMsg_GetDisbandedByAdmin);
                    if (message.GrpMsg_GetC2cInviteJoinGroup != null && Object.hasOwnProperty.call(message, "GrpMsg_GetC2cInviteJoinGroup"))
                        writer.uint32(/* id 17, wireType 0 =*/136).uint32(message.GrpMsg_GetC2cInviteJoinGroup);
                    return writer;
                };

                /**
                 * Encodes the specified FlagInfo message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.FlagInfo.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.IFlagInfo} message FlagInfo message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                FlagInfo.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a FlagInfo message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.FlagInfo} FlagInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                FlagInfo.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.FlagInfo();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.GrpMsg_Kick_Admin = reader.uint32();
                                break;
                            }
                        case 2: {
                                message.GrpMsg_HiddenGrp = reader.uint32();
                                break;
                            }
                        case 3: {
                                message.GrpMsg_WordingDown = reader.uint32();
                                break;
                            }
                        case 4: {
                                message.FrdMsg_GetBusiCard = reader.uint32();
                                break;
                            }
                        case 5: {
                                message.GrpMsg_GetOfficialAccount = reader.uint32();
                                break;
                            }
                        case 6: {
                                message.GrpMsg_GetPayInGroup = reader.uint32();
                                break;
                            }
                        case 7: {
                                message.FrdMsg_Discuss2ManyChat = reader.uint32();
                                break;
                            }
                        case 8: {
                                message.GrpMsg_NotAllowJoinGrp_InviteNotFrd = reader.uint32();
                                break;
                            }
                        case 9: {
                                message.FrdMsg_NeedWaitingMsg = reader.uint32();
                                break;
                            }
                        case 10: {
                                message.FrdMsgUint32NeedAllUnreadMsg = reader.uint32();
                                break;
                            }
                        case 11: {
                                message.GrpMsg_NeedAutoAdminWording = reader.uint32();
                                break;
                            }
                        case 12: {
                                message.GrpMsgGetTransferGroupMsgFlag = reader.uint32();
                                break;
                            }
                        case 13: {
                                message.GrpMsgGetQuitPayGroupMsgFlag = reader.uint32();
                                break;
                            }
                        case 14: {
                                message.GrpMsgSupportInviteAutoJoin = reader.uint32();
                                break;
                            }
                        case 15: {
                                message.GrpMsgMaskInviteAutoJoin = reader.uint32();
                                break;
                            }
                        case 16: {
                                message.GrpMsg_GetDisbandedByAdmin = reader.uint32();
                                break;
                            }
                        case 17: {
                                message.GrpMsg_GetC2cInviteJoinGroup = reader.uint32();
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
                 * Decodes a FlagInfo message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.FlagInfo} FlagInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                FlagInfo.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a FlagInfo message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                FlagInfo.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.GrpMsg_Kick_Admin != null && message.hasOwnProperty("GrpMsg_Kick_Admin"))
                        if (!$util.isInteger(message.GrpMsg_Kick_Admin))
                            return "GrpMsg_Kick_Admin: integer expected";
                    if (message.GrpMsg_HiddenGrp != null && message.hasOwnProperty("GrpMsg_HiddenGrp"))
                        if (!$util.isInteger(message.GrpMsg_HiddenGrp))
                            return "GrpMsg_HiddenGrp: integer expected";
                    if (message.GrpMsg_WordingDown != null && message.hasOwnProperty("GrpMsg_WordingDown"))
                        if (!$util.isInteger(message.GrpMsg_WordingDown))
                            return "GrpMsg_WordingDown: integer expected";
                    if (message.FrdMsg_GetBusiCard != null && message.hasOwnProperty("FrdMsg_GetBusiCard"))
                        if (!$util.isInteger(message.FrdMsg_GetBusiCard))
                            return "FrdMsg_GetBusiCard: integer expected";
                    if (message.GrpMsg_GetOfficialAccount != null && message.hasOwnProperty("GrpMsg_GetOfficialAccount"))
                        if (!$util.isInteger(message.GrpMsg_GetOfficialAccount))
                            return "GrpMsg_GetOfficialAccount: integer expected";
                    if (message.GrpMsg_GetPayInGroup != null && message.hasOwnProperty("GrpMsg_GetPayInGroup"))
                        if (!$util.isInteger(message.GrpMsg_GetPayInGroup))
                            return "GrpMsg_GetPayInGroup: integer expected";
                    if (message.FrdMsg_Discuss2ManyChat != null && message.hasOwnProperty("FrdMsg_Discuss2ManyChat"))
                        if (!$util.isInteger(message.FrdMsg_Discuss2ManyChat))
                            return "FrdMsg_Discuss2ManyChat: integer expected";
                    if (message.GrpMsg_NotAllowJoinGrp_InviteNotFrd != null && message.hasOwnProperty("GrpMsg_NotAllowJoinGrp_InviteNotFrd"))
                        if (!$util.isInteger(message.GrpMsg_NotAllowJoinGrp_InviteNotFrd))
                            return "GrpMsg_NotAllowJoinGrp_InviteNotFrd: integer expected";
                    if (message.FrdMsg_NeedWaitingMsg != null && message.hasOwnProperty("FrdMsg_NeedWaitingMsg"))
                        if (!$util.isInteger(message.FrdMsg_NeedWaitingMsg))
                            return "FrdMsg_NeedWaitingMsg: integer expected";
                    if (message.FrdMsgUint32NeedAllUnreadMsg != null && message.hasOwnProperty("FrdMsgUint32NeedAllUnreadMsg"))
                        if (!$util.isInteger(message.FrdMsgUint32NeedAllUnreadMsg))
                            return "FrdMsgUint32NeedAllUnreadMsg: integer expected";
                    if (message.GrpMsg_NeedAutoAdminWording != null && message.hasOwnProperty("GrpMsg_NeedAutoAdminWording"))
                        if (!$util.isInteger(message.GrpMsg_NeedAutoAdminWording))
                            return "GrpMsg_NeedAutoAdminWording: integer expected";
                    if (message.GrpMsgGetTransferGroupMsgFlag != null && message.hasOwnProperty("GrpMsgGetTransferGroupMsgFlag"))
                        if (!$util.isInteger(message.GrpMsgGetTransferGroupMsgFlag))
                            return "GrpMsgGetTransferGroupMsgFlag: integer expected";
                    if (message.GrpMsgGetQuitPayGroupMsgFlag != null && message.hasOwnProperty("GrpMsgGetQuitPayGroupMsgFlag"))
                        if (!$util.isInteger(message.GrpMsgGetQuitPayGroupMsgFlag))
                            return "GrpMsgGetQuitPayGroupMsgFlag: integer expected";
                    if (message.GrpMsgSupportInviteAutoJoin != null && message.hasOwnProperty("GrpMsgSupportInviteAutoJoin"))
                        if (!$util.isInteger(message.GrpMsgSupportInviteAutoJoin))
                            return "GrpMsgSupportInviteAutoJoin: integer expected";
                    if (message.GrpMsgMaskInviteAutoJoin != null && message.hasOwnProperty("GrpMsgMaskInviteAutoJoin"))
                        if (!$util.isInteger(message.GrpMsgMaskInviteAutoJoin))
                            return "GrpMsgMaskInviteAutoJoin: integer expected";
                    if (message.GrpMsg_GetDisbandedByAdmin != null && message.hasOwnProperty("GrpMsg_GetDisbandedByAdmin"))
                        if (!$util.isInteger(message.GrpMsg_GetDisbandedByAdmin))
                            return "GrpMsg_GetDisbandedByAdmin: integer expected";
                    if (message.GrpMsg_GetC2cInviteJoinGroup != null && message.hasOwnProperty("GrpMsg_GetC2cInviteJoinGroup"))
                        if (!$util.isInteger(message.GrpMsg_GetC2cInviteJoinGroup))
                            return "GrpMsg_GetC2cInviteJoinGroup: integer expected";
                    return null;
                };

                /**
                 * Creates a FlagInfo message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.FlagInfo} FlagInfo
                 */
                FlagInfo.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.FlagInfo)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.FlagInfo();
                    if (object.GrpMsg_Kick_Admin != null)
                        message.GrpMsg_Kick_Admin = object.GrpMsg_Kick_Admin >>> 0;
                    if (object.GrpMsg_HiddenGrp != null)
                        message.GrpMsg_HiddenGrp = object.GrpMsg_HiddenGrp >>> 0;
                    if (object.GrpMsg_WordingDown != null)
                        message.GrpMsg_WordingDown = object.GrpMsg_WordingDown >>> 0;
                    if (object.FrdMsg_GetBusiCard != null)
                        message.FrdMsg_GetBusiCard = object.FrdMsg_GetBusiCard >>> 0;
                    if (object.GrpMsg_GetOfficialAccount != null)
                        message.GrpMsg_GetOfficialAccount = object.GrpMsg_GetOfficialAccount >>> 0;
                    if (object.GrpMsg_GetPayInGroup != null)
                        message.GrpMsg_GetPayInGroup = object.GrpMsg_GetPayInGroup >>> 0;
                    if (object.FrdMsg_Discuss2ManyChat != null)
                        message.FrdMsg_Discuss2ManyChat = object.FrdMsg_Discuss2ManyChat >>> 0;
                    if (object.GrpMsg_NotAllowJoinGrp_InviteNotFrd != null)
                        message.GrpMsg_NotAllowJoinGrp_InviteNotFrd = object.GrpMsg_NotAllowJoinGrp_InviteNotFrd >>> 0;
                    if (object.FrdMsg_NeedWaitingMsg != null)
                        message.FrdMsg_NeedWaitingMsg = object.FrdMsg_NeedWaitingMsg >>> 0;
                    if (object.FrdMsgUint32NeedAllUnreadMsg != null)
                        message.FrdMsgUint32NeedAllUnreadMsg = object.FrdMsgUint32NeedAllUnreadMsg >>> 0;
                    if (object.GrpMsg_NeedAutoAdminWording != null)
                        message.GrpMsg_NeedAutoAdminWording = object.GrpMsg_NeedAutoAdminWording >>> 0;
                    if (object.GrpMsgGetTransferGroupMsgFlag != null)
                        message.GrpMsgGetTransferGroupMsgFlag = object.GrpMsgGetTransferGroupMsgFlag >>> 0;
                    if (object.GrpMsgGetQuitPayGroupMsgFlag != null)
                        message.GrpMsgGetQuitPayGroupMsgFlag = object.GrpMsgGetQuitPayGroupMsgFlag >>> 0;
                    if (object.GrpMsgSupportInviteAutoJoin != null)
                        message.GrpMsgSupportInviteAutoJoin = object.GrpMsgSupportInviteAutoJoin >>> 0;
                    if (object.GrpMsgMaskInviteAutoJoin != null)
                        message.GrpMsgMaskInviteAutoJoin = object.GrpMsgMaskInviteAutoJoin >>> 0;
                    if (object.GrpMsg_GetDisbandedByAdmin != null)
                        message.GrpMsg_GetDisbandedByAdmin = object.GrpMsg_GetDisbandedByAdmin >>> 0;
                    if (object.GrpMsg_GetC2cInviteJoinGroup != null)
                        message.GrpMsg_GetC2cInviteJoinGroup = object.GrpMsg_GetC2cInviteJoinGroup >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a FlagInfo message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @static
                 * @param {tencent.mobileim.structmsg.FlagInfo} message FlagInfo
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                FlagInfo.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.GrpMsg_Kick_Admin = 0;
                        object.GrpMsg_HiddenGrp = 0;
                        object.GrpMsg_WordingDown = 0;
                        object.FrdMsg_GetBusiCard = 0;
                        object.GrpMsg_GetOfficialAccount = 0;
                        object.GrpMsg_GetPayInGroup = 0;
                        object.FrdMsg_Discuss2ManyChat = 0;
                        object.GrpMsg_NotAllowJoinGrp_InviteNotFrd = 0;
                        object.FrdMsg_NeedWaitingMsg = 0;
                        object.FrdMsgUint32NeedAllUnreadMsg = 0;
                        object.GrpMsg_NeedAutoAdminWording = 0;
                        object.GrpMsgGetTransferGroupMsgFlag = 0;
                        object.GrpMsgGetQuitPayGroupMsgFlag = 0;
                        object.GrpMsgSupportInviteAutoJoin = 0;
                        object.GrpMsgMaskInviteAutoJoin = 0;
                        object.GrpMsg_GetDisbandedByAdmin = 0;
                        object.GrpMsg_GetC2cInviteJoinGroup = 0;
                    }
                    if (message.GrpMsg_Kick_Admin != null && message.hasOwnProperty("GrpMsg_Kick_Admin"))
                        object.GrpMsg_Kick_Admin = message.GrpMsg_Kick_Admin;
                    if (message.GrpMsg_HiddenGrp != null && message.hasOwnProperty("GrpMsg_HiddenGrp"))
                        object.GrpMsg_HiddenGrp = message.GrpMsg_HiddenGrp;
                    if (message.GrpMsg_WordingDown != null && message.hasOwnProperty("GrpMsg_WordingDown"))
                        object.GrpMsg_WordingDown = message.GrpMsg_WordingDown;
                    if (message.FrdMsg_GetBusiCard != null && message.hasOwnProperty("FrdMsg_GetBusiCard"))
                        object.FrdMsg_GetBusiCard = message.FrdMsg_GetBusiCard;
                    if (message.GrpMsg_GetOfficialAccount != null && message.hasOwnProperty("GrpMsg_GetOfficialAccount"))
                        object.GrpMsg_GetOfficialAccount = message.GrpMsg_GetOfficialAccount;
                    if (message.GrpMsg_GetPayInGroup != null && message.hasOwnProperty("GrpMsg_GetPayInGroup"))
                        object.GrpMsg_GetPayInGroup = message.GrpMsg_GetPayInGroup;
                    if (message.FrdMsg_Discuss2ManyChat != null && message.hasOwnProperty("FrdMsg_Discuss2ManyChat"))
                        object.FrdMsg_Discuss2ManyChat = message.FrdMsg_Discuss2ManyChat;
                    if (message.GrpMsg_NotAllowJoinGrp_InviteNotFrd != null && message.hasOwnProperty("GrpMsg_NotAllowJoinGrp_InviteNotFrd"))
                        object.GrpMsg_NotAllowJoinGrp_InviteNotFrd = message.GrpMsg_NotAllowJoinGrp_InviteNotFrd;
                    if (message.FrdMsg_NeedWaitingMsg != null && message.hasOwnProperty("FrdMsg_NeedWaitingMsg"))
                        object.FrdMsg_NeedWaitingMsg = message.FrdMsg_NeedWaitingMsg;
                    if (message.FrdMsgUint32NeedAllUnreadMsg != null && message.hasOwnProperty("FrdMsgUint32NeedAllUnreadMsg"))
                        object.FrdMsgUint32NeedAllUnreadMsg = message.FrdMsgUint32NeedAllUnreadMsg;
                    if (message.GrpMsg_NeedAutoAdminWording != null && message.hasOwnProperty("GrpMsg_NeedAutoAdminWording"))
                        object.GrpMsg_NeedAutoAdminWording = message.GrpMsg_NeedAutoAdminWording;
                    if (message.GrpMsgGetTransferGroupMsgFlag != null && message.hasOwnProperty("GrpMsgGetTransferGroupMsgFlag"))
                        object.GrpMsgGetTransferGroupMsgFlag = message.GrpMsgGetTransferGroupMsgFlag;
                    if (message.GrpMsgGetQuitPayGroupMsgFlag != null && message.hasOwnProperty("GrpMsgGetQuitPayGroupMsgFlag"))
                        object.GrpMsgGetQuitPayGroupMsgFlag = message.GrpMsgGetQuitPayGroupMsgFlag;
                    if (message.GrpMsgSupportInviteAutoJoin != null && message.hasOwnProperty("GrpMsgSupportInviteAutoJoin"))
                        object.GrpMsgSupportInviteAutoJoin = message.GrpMsgSupportInviteAutoJoin;
                    if (message.GrpMsgMaskInviteAutoJoin != null && message.hasOwnProperty("GrpMsgMaskInviteAutoJoin"))
                        object.GrpMsgMaskInviteAutoJoin = message.GrpMsgMaskInviteAutoJoin;
                    if (message.GrpMsg_GetDisbandedByAdmin != null && message.hasOwnProperty("GrpMsg_GetDisbandedByAdmin"))
                        object.GrpMsg_GetDisbandedByAdmin = message.GrpMsg_GetDisbandedByAdmin;
                    if (message.GrpMsg_GetC2cInviteJoinGroup != null && message.hasOwnProperty("GrpMsg_GetC2cInviteJoinGroup"))
                        object.GrpMsg_GetC2cInviteJoinGroup = message.GrpMsg_GetC2cInviteJoinGroup;
                    return object;
                };

                /**
                 * Converts this FlagInfo to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                FlagInfo.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for FlagInfo
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.FlagInfo
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                FlagInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.FlagInfo";
                };

                return FlagInfo;
            })();

            structmsg.ReqSystemMsgNew = (function() {

                /**
                 * Properties of a ReqSystemMsgNew.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IReqSystemMsgNew
                 * @property {number|null} [msgNum] ReqSystemMsgNew msgNum
                 * @property {number|Long|null} [latestFriendSeq] ReqSystemMsgNew latestFriendSeq
                 * @property {number|Long|null} [latestGroupSeq] ReqSystemMsgNew latestGroupSeq
                 * @property {number|null} [version] ReqSystemMsgNew version
                 * @property {tencent.mobileim.structmsg.CheckType|null} [checktype] ReqSystemMsgNew checktype
                 * @property {tencent.mobileim.structmsg.IFlagInfo|null} [flag] ReqSystemMsgNew flag
                 * @property {number|null} [language] ReqSystemMsgNew language
                 * @property {boolean|null} [isGetFrdRibbon] ReqSystemMsgNew isGetFrdRibbon
                 * @property {boolean|null} [isGetGrpRibbon] ReqSystemMsgNew isGetGrpRibbon
                 * @property {number|Long|null} [friendMsgTypeFlag] ReqSystemMsgNew friendMsgTypeFlag
                 * @property {number|null} [uint32ReqMsgType] ReqSystemMsgNew uint32ReqMsgType
                 * @property {number|null} [uint32NeedUid] ReqSystemMsgNew uint32NeedUid
                 */

                /**
                 * Constructs a new ReqSystemMsgNew.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a ReqSystemMsgNew.
                 * @implements IReqSystemMsgNew
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgNew=} [properties] Properties to set
                 */
                function ReqSystemMsgNew(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * ReqSystemMsgNew msgNum.
                 * @member {number} msgNum
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.msgNum = 0;

                /**
                 * ReqSystemMsgNew latestFriendSeq.
                 * @member {number|Long} latestFriendSeq
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.latestFriendSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqSystemMsgNew latestGroupSeq.
                 * @member {number|Long} latestGroupSeq
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.latestGroupSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqSystemMsgNew version.
                 * @member {number} version
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.version = 0;

                /**
                 * ReqSystemMsgNew checktype.
                 * @member {tencent.mobileim.structmsg.CheckType} checktype
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.checktype = 1;

                /**
                 * ReqSystemMsgNew flag.
                 * @member {tencent.mobileim.structmsg.IFlagInfo|null|undefined} flag
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.flag = null;

                /**
                 * ReqSystemMsgNew language.
                 * @member {number} language
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.language = 0;

                /**
                 * ReqSystemMsgNew isGetFrdRibbon.
                 * @member {boolean} isGetFrdRibbon
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.isGetFrdRibbon = true;

                /**
                 * ReqSystemMsgNew isGetGrpRibbon.
                 * @member {boolean} isGetGrpRibbon
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.isGetGrpRibbon = true;

                /**
                 * ReqSystemMsgNew friendMsgTypeFlag.
                 * @member {number|Long} friendMsgTypeFlag
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.friendMsgTypeFlag = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqSystemMsgNew uint32ReqMsgType.
                 * @member {number} uint32ReqMsgType
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.uint32ReqMsgType = 0;

                /**
                 * ReqSystemMsgNew uint32NeedUid.
                 * @member {number} uint32NeedUid
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 */
                ReqSystemMsgNew.prototype.uint32NeedUid = 0;

                /**
                 * Creates a new ReqSystemMsgNew instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgNew=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgNew} ReqSystemMsgNew instance
                 */
                ReqSystemMsgNew.create = function create(properties) {
                    return new ReqSystemMsgNew(properties);
                };

                /**
                 * Encodes the specified ReqSystemMsgNew message. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgNew.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgNew} message ReqSystemMsgNew message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqSystemMsgNew.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.msgNum != null && Object.hasOwnProperty.call(message, "msgNum"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.msgNum);
                    if (message.latestFriendSeq != null && Object.hasOwnProperty.call(message, "latestFriendSeq"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.latestFriendSeq);
                    if (message.latestGroupSeq != null && Object.hasOwnProperty.call(message, "latestGroupSeq"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.latestGroupSeq);
                    if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                        writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.version);
                    if (message.checktype != null && Object.hasOwnProperty.call(message, "checktype"))
                        writer.uint32(/* id 5, wireType 0 =*/40).int32(message.checktype);
                    if (message.flag != null && Object.hasOwnProperty.call(message, "flag"))
                        $root.tencent.mobileim.structmsg.FlagInfo.encode(message.flag, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
                    if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                        writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.language);
                    if (message.isGetFrdRibbon != null && Object.hasOwnProperty.call(message, "isGetFrdRibbon"))
                        writer.uint32(/* id 8, wireType 0 =*/64).bool(message.isGetFrdRibbon);
                    if (message.isGetGrpRibbon != null && Object.hasOwnProperty.call(message, "isGetGrpRibbon"))
                        writer.uint32(/* id 9, wireType 0 =*/72).bool(message.isGetGrpRibbon);
                    if (message.friendMsgTypeFlag != null && Object.hasOwnProperty.call(message, "friendMsgTypeFlag"))
                        writer.uint32(/* id 10, wireType 0 =*/80).uint64(message.friendMsgTypeFlag);
                    if (message.uint32ReqMsgType != null && Object.hasOwnProperty.call(message, "uint32ReqMsgType"))
                        writer.uint32(/* id 11, wireType 0 =*/88).uint32(message.uint32ReqMsgType);
                    if (message.uint32NeedUid != null && Object.hasOwnProperty.call(message, "uint32NeedUid"))
                        writer.uint32(/* id 16, wireType 0 =*/128).uint32(message.uint32NeedUid);
                    return writer;
                };

                /**
                 * Encodes the specified ReqSystemMsgNew message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgNew.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgNew} message ReqSystemMsgNew message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqSystemMsgNew.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a ReqSystemMsgNew message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgNew} ReqSystemMsgNew
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqSystemMsgNew.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.ReqSystemMsgNew();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.msgNum = reader.uint32();
                                break;
                            }
                        case 2: {
                                message.latestFriendSeq = reader.uint64();
                                break;
                            }
                        case 3: {
                                message.latestGroupSeq = reader.uint64();
                                break;
                            }
                        case 4: {
                                message.version = reader.uint32();
                                break;
                            }
                        case 5: {
                                message.checktype = reader.int32();
                                break;
                            }
                        case 6: {
                                message.flag = $root.tencent.mobileim.structmsg.FlagInfo.decode(reader, reader.uint32());
                                break;
                            }
                        case 7: {
                                message.language = reader.uint32();
                                break;
                            }
                        case 8: {
                                message.isGetFrdRibbon = reader.bool();
                                break;
                            }
                        case 9: {
                                message.isGetGrpRibbon = reader.bool();
                                break;
                            }
                        case 10: {
                                message.friendMsgTypeFlag = reader.uint64();
                                break;
                            }
                        case 11: {
                                message.uint32ReqMsgType = reader.uint32();
                                break;
                            }
                        case 16: {
                                message.uint32NeedUid = reader.uint32();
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
                 * Decodes a ReqSystemMsgNew message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgNew} ReqSystemMsgNew
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqSystemMsgNew.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a ReqSystemMsgNew message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ReqSystemMsgNew.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.msgNum != null && message.hasOwnProperty("msgNum"))
                        if (!$util.isInteger(message.msgNum))
                            return "msgNum: integer expected";
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (!$util.isInteger(message.latestFriendSeq) && !(message.latestFriendSeq && $util.isInteger(message.latestFriendSeq.low) && $util.isInteger(message.latestFriendSeq.high)))
                            return "latestFriendSeq: integer|Long expected";
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (!$util.isInteger(message.latestGroupSeq) && !(message.latestGroupSeq && $util.isInteger(message.latestGroupSeq.low) && $util.isInteger(message.latestGroupSeq.high)))
                            return "latestGroupSeq: integer|Long expected";
                    if (message.version != null && message.hasOwnProperty("version"))
                        if (!$util.isInteger(message.version))
                            return "version: integer expected";
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        switch (message.checktype) {
                        default:
                            return "checktype: enum value expected";
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                            break;
                        }
                    if (message.flag != null && message.hasOwnProperty("flag")) {
                        let error = $root.tencent.mobileim.structmsg.FlagInfo.verify(message.flag);
                        if (error)
                            return "flag." + error;
                    }
                    if (message.language != null && message.hasOwnProperty("language"))
                        if (!$util.isInteger(message.language))
                            return "language: integer expected";
                    if (message.isGetFrdRibbon != null && message.hasOwnProperty("isGetFrdRibbon"))
                        if (typeof message.isGetFrdRibbon !== "boolean")
                            return "isGetFrdRibbon: boolean expected";
                    if (message.isGetGrpRibbon != null && message.hasOwnProperty("isGetGrpRibbon"))
                        if (typeof message.isGetGrpRibbon !== "boolean")
                            return "isGetGrpRibbon: boolean expected";
                    if (message.friendMsgTypeFlag != null && message.hasOwnProperty("friendMsgTypeFlag"))
                        if (!$util.isInteger(message.friendMsgTypeFlag) && !(message.friendMsgTypeFlag && $util.isInteger(message.friendMsgTypeFlag.low) && $util.isInteger(message.friendMsgTypeFlag.high)))
                            return "friendMsgTypeFlag: integer|Long expected";
                    if (message.uint32ReqMsgType != null && message.hasOwnProperty("uint32ReqMsgType"))
                        if (!$util.isInteger(message.uint32ReqMsgType))
                            return "uint32ReqMsgType: integer expected";
                    if (message.uint32NeedUid != null && message.hasOwnProperty("uint32NeedUid"))
                        if (!$util.isInteger(message.uint32NeedUid))
                            return "uint32NeedUid: integer expected";
                    return null;
                };

                /**
                 * Creates a ReqSystemMsgNew message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgNew} ReqSystemMsgNew
                 */
                ReqSystemMsgNew.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.ReqSystemMsgNew)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.ReqSystemMsgNew();
                    if (object.msgNum != null)
                        message.msgNum = object.msgNum >>> 0;
                    if (object.latestFriendSeq != null)
                        if ($util.Long)
                            (message.latestFriendSeq = $util.Long.fromValue(object.latestFriendSeq)).unsigned = true;
                        else if (typeof object.latestFriendSeq === "string")
                            message.latestFriendSeq = parseInt(object.latestFriendSeq, 10);
                        else if (typeof object.latestFriendSeq === "number")
                            message.latestFriendSeq = object.latestFriendSeq;
                        else if (typeof object.latestFriendSeq === "object")
                            message.latestFriendSeq = new $util.LongBits(object.latestFriendSeq.low >>> 0, object.latestFriendSeq.high >>> 0).toNumber(true);
                    if (object.latestGroupSeq != null)
                        if ($util.Long)
                            (message.latestGroupSeq = $util.Long.fromValue(object.latestGroupSeq)).unsigned = true;
                        else if (typeof object.latestGroupSeq === "string")
                            message.latestGroupSeq = parseInt(object.latestGroupSeq, 10);
                        else if (typeof object.latestGroupSeq === "number")
                            message.latestGroupSeq = object.latestGroupSeq;
                        else if (typeof object.latestGroupSeq === "object")
                            message.latestGroupSeq = new $util.LongBits(object.latestGroupSeq.low >>> 0, object.latestGroupSeq.high >>> 0).toNumber(true);
                    if (object.version != null)
                        message.version = object.version >>> 0;
                    switch (object.checktype) {
                    default:
                        if (typeof object.checktype === "number") {
                            message.checktype = object.checktype;
                            break;
                        }
                        break;
                    case "Check_Default":
                    case 1:
                        message.checktype = 1;
                        break;
                    case "Check_Friend":
                    case 2:
                        message.checktype = 2;
                        break;
                    case "Check_Group":
                    case 3:
                        message.checktype = 3;
                        break;
                    case "Check_Both":
                    case 4:
                        message.checktype = 4;
                        break;
                    }
                    if (object.flag != null) {
                        if (typeof object.flag !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.ReqSystemMsgNew.flag: object expected");
                        message.flag = $root.tencent.mobileim.structmsg.FlagInfo.fromObject(object.flag);
                    }
                    if (object.language != null)
                        message.language = object.language >>> 0;
                    if (object.isGetFrdRibbon != null)
                        message.isGetFrdRibbon = Boolean(object.isGetFrdRibbon);
                    if (object.isGetGrpRibbon != null)
                        message.isGetGrpRibbon = Boolean(object.isGetGrpRibbon);
                    if (object.friendMsgTypeFlag != null)
                        if ($util.Long)
                            (message.friendMsgTypeFlag = $util.Long.fromValue(object.friendMsgTypeFlag)).unsigned = true;
                        else if (typeof object.friendMsgTypeFlag === "string")
                            message.friendMsgTypeFlag = parseInt(object.friendMsgTypeFlag, 10);
                        else if (typeof object.friendMsgTypeFlag === "number")
                            message.friendMsgTypeFlag = object.friendMsgTypeFlag;
                        else if (typeof object.friendMsgTypeFlag === "object")
                            message.friendMsgTypeFlag = new $util.LongBits(object.friendMsgTypeFlag.low >>> 0, object.friendMsgTypeFlag.high >>> 0).toNumber(true);
                    if (object.uint32ReqMsgType != null)
                        message.uint32ReqMsgType = object.uint32ReqMsgType >>> 0;
                    if (object.uint32NeedUid != null)
                        message.uint32NeedUid = object.uint32NeedUid >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a ReqSystemMsgNew message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @static
                 * @param {tencent.mobileim.structmsg.ReqSystemMsgNew} message ReqSystemMsgNew
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ReqSystemMsgNew.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.msgNum = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestFriendSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestFriendSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestGroupSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestGroupSeq = options.longs === String ? "0" : 0;
                        object.version = 0;
                        object.checktype = options.enums === String ? "Check_Default" : 1;
                        object.flag = null;
                        object.language = 0;
                        object.isGetFrdRibbon = true;
                        object.isGetGrpRibbon = true;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.friendMsgTypeFlag = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.friendMsgTypeFlag = options.longs === String ? "0" : 0;
                        object.uint32ReqMsgType = 0;
                        object.uint32NeedUid = 0;
                    }
                    if (message.msgNum != null && message.hasOwnProperty("msgNum"))
                        object.msgNum = message.msgNum;
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (typeof message.latestFriendSeq === "number")
                            object.latestFriendSeq = options.longs === String ? String(message.latestFriendSeq) : message.latestFriendSeq;
                        else
                            object.latestFriendSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestFriendSeq) : options.longs === Number ? new $util.LongBits(message.latestFriendSeq.low >>> 0, message.latestFriendSeq.high >>> 0).toNumber(true) : message.latestFriendSeq;
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (typeof message.latestGroupSeq === "number")
                            object.latestGroupSeq = options.longs === String ? String(message.latestGroupSeq) : message.latestGroupSeq;
                        else
                            object.latestGroupSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestGroupSeq) : options.longs === Number ? new $util.LongBits(message.latestGroupSeq.low >>> 0, message.latestGroupSeq.high >>> 0).toNumber(true) : message.latestGroupSeq;
                    if (message.version != null && message.hasOwnProperty("version"))
                        object.version = message.version;
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        object.checktype = options.enums === String ? $root.tencent.mobileim.structmsg.CheckType[message.checktype] === undefined ? message.checktype : $root.tencent.mobileim.structmsg.CheckType[message.checktype] : message.checktype;
                    if (message.flag != null && message.hasOwnProperty("flag"))
                        object.flag = $root.tencent.mobileim.structmsg.FlagInfo.toObject(message.flag, options);
                    if (message.language != null && message.hasOwnProperty("language"))
                        object.language = message.language;
                    if (message.isGetFrdRibbon != null && message.hasOwnProperty("isGetFrdRibbon"))
                        object.isGetFrdRibbon = message.isGetFrdRibbon;
                    if (message.isGetGrpRibbon != null && message.hasOwnProperty("isGetGrpRibbon"))
                        object.isGetGrpRibbon = message.isGetGrpRibbon;
                    if (message.friendMsgTypeFlag != null && message.hasOwnProperty("friendMsgTypeFlag"))
                        if (typeof message.friendMsgTypeFlag === "number")
                            object.friendMsgTypeFlag = options.longs === String ? String(message.friendMsgTypeFlag) : message.friendMsgTypeFlag;
                        else
                            object.friendMsgTypeFlag = options.longs === String ? $util.Long.prototype.toString.call(message.friendMsgTypeFlag) : options.longs === Number ? new $util.LongBits(message.friendMsgTypeFlag.low >>> 0, message.friendMsgTypeFlag.high >>> 0).toNumber(true) : message.friendMsgTypeFlag;
                    if (message.uint32ReqMsgType != null && message.hasOwnProperty("uint32ReqMsgType"))
                        object.uint32ReqMsgType = message.uint32ReqMsgType;
                    if (message.uint32NeedUid != null && message.hasOwnProperty("uint32NeedUid"))
                        object.uint32NeedUid = message.uint32NeedUid;
                    return object;
                };

                /**
                 * Converts this ReqSystemMsgNew to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ReqSystemMsgNew.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for ReqSystemMsgNew
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgNew
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                ReqSystemMsgNew.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.ReqSystemMsgNew";
                };

                return ReqSystemMsgNew;
            })();

            structmsg.RspSystemMsgNew = (function() {

                /**
                 * Properties of a RspSystemMsgNew.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IRspSystemMsgNew
                 * @property {tencent.mobileim.structmsg.IRspHead|null} [head] RspSystemMsgNew head
                 * @property {number|null} [unreadFriendCount] RspSystemMsgNew unreadFriendCount
                 * @property {number|null} [unreadGroupCount] RspSystemMsgNew unreadGroupCount
                 * @property {number|Long|null} [latestFriendSeq] RspSystemMsgNew latestFriendSeq
                 * @property {number|Long|null} [latestGroupSeq] RspSystemMsgNew latestGroupSeq
                 * @property {number|Long|null} [followingFriendSeq] RspSystemMsgNew followingFriendSeq
                 * @property {number|Long|null} [followingGroupSeq] RspSystemMsgNew followingGroupSeq
                 * @property {Array.<tencent.mobileim.structmsg.IStructMsg>|null} [friendmsgs] RspSystemMsgNew friendmsgs
                 * @property {Array.<tencent.mobileim.structmsg.IStructMsg>|null} [groupmsgs] RspSystemMsgNew groupmsgs
                 * @property {tencent.mobileim.structmsg.IStructMsg|null} [msgRibbonFriend] RspSystemMsgNew msgRibbonFriend
                 * @property {tencent.mobileim.structmsg.IStructMsg|null} [msgRibbonGroup] RspSystemMsgNew msgRibbonGroup
                 * @property {string|null} [msgDisplay] RspSystemMsgNew msgDisplay
                 * @property {string|null} [grpMsgDisplay] RspSystemMsgNew grpMsgDisplay
                 * @property {number|null} [uint32Over] RspSystemMsgNew uint32Over
                 * @property {tencent.mobileim.structmsg.CheckType|null} [checktype] RspSystemMsgNew checktype
                 * @property {string|null} [bytesGameNick] RspSystemMsgNew bytesGameNick
                 * @property {Uint8Array|null} [bytesUndecidForQim] RspSystemMsgNew bytesUndecidForQim
                 * @property {number|null} [uint32UnReadCount3] RspSystemMsgNew uint32UnReadCount3
                 * @property {number|null} [uint32HasSuspiciousFlag] RspSystemMsgNew uint32HasSuspiciousFlag
                 */

                /**
                 * Constructs a new RspSystemMsgNew.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a RspSystemMsgNew.
                 * @implements IRspSystemMsgNew
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgNew=} [properties] Properties to set
                 */
                function RspSystemMsgNew(properties) {
                    this.friendmsgs = [];
                    this.groupmsgs = [];
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * RspSystemMsgNew head.
                 * @member {tencent.mobileim.structmsg.IRspHead|null|undefined} head
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.head = null;

                /**
                 * RspSystemMsgNew unreadFriendCount.
                 * @member {number} unreadFriendCount
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.unreadFriendCount = 0;

                /**
                 * RspSystemMsgNew unreadGroupCount.
                 * @member {number} unreadGroupCount
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.unreadGroupCount = 0;

                /**
                 * RspSystemMsgNew latestFriendSeq.
                 * @member {number|Long} latestFriendSeq
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.latestFriendSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspSystemMsgNew latestGroupSeq.
                 * @member {number|Long} latestGroupSeq
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.latestGroupSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspSystemMsgNew followingFriendSeq.
                 * @member {number|Long} followingFriendSeq
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.followingFriendSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspSystemMsgNew followingGroupSeq.
                 * @member {number|Long} followingGroupSeq
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.followingGroupSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspSystemMsgNew friendmsgs.
                 * @member {Array.<tencent.mobileim.structmsg.IStructMsg>} friendmsgs
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.friendmsgs = $util.emptyArray;

                /**
                 * RspSystemMsgNew groupmsgs.
                 * @member {Array.<tencent.mobileim.structmsg.IStructMsg>} groupmsgs
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.groupmsgs = $util.emptyArray;

                /**
                 * RspSystemMsgNew msgRibbonFriend.
                 * @member {tencent.mobileim.structmsg.IStructMsg|null|undefined} msgRibbonFriend
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.msgRibbonFriend = null;

                /**
                 * RspSystemMsgNew msgRibbonGroup.
                 * @member {tencent.mobileim.structmsg.IStructMsg|null|undefined} msgRibbonGroup
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.msgRibbonGroup = null;

                /**
                 * RspSystemMsgNew msgDisplay.
                 * @member {string} msgDisplay
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.msgDisplay = "";

                /**
                 * RspSystemMsgNew grpMsgDisplay.
                 * @member {string} grpMsgDisplay
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.grpMsgDisplay = "";

                /**
                 * RspSystemMsgNew uint32Over.
                 * @member {number} uint32Over
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.uint32Over = 0;

                /**
                 * RspSystemMsgNew checktype.
                 * @member {tencent.mobileim.structmsg.CheckType} checktype
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.checktype = 1;

                /**
                 * RspSystemMsgNew bytesGameNick.
                 * @member {string} bytesGameNick
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.bytesGameNick = "";

                /**
                 * RspSystemMsgNew bytesUndecidForQim.
                 * @member {Uint8Array} bytesUndecidForQim
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.bytesUndecidForQim = $util.newBuffer([]);

                /**
                 * RspSystemMsgNew uint32UnReadCount3.
                 * @member {number} uint32UnReadCount3
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.uint32UnReadCount3 = 0;

                /**
                 * RspSystemMsgNew uint32HasSuspiciousFlag.
                 * @member {number} uint32HasSuspiciousFlag
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 */
                RspSystemMsgNew.prototype.uint32HasSuspiciousFlag = 0;

                /**
                 * Creates a new RspSystemMsgNew instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgNew=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgNew} RspSystemMsgNew instance
                 */
                RspSystemMsgNew.create = function create(properties) {
                    return new RspSystemMsgNew(properties);
                };

                /**
                 * Encodes the specified RspSystemMsgNew message. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgNew.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgNew} message RspSystemMsgNew message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspSystemMsgNew.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                        $root.tencent.mobileim.structmsg.RspHead.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                    if (message.unreadFriendCount != null && Object.hasOwnProperty.call(message, "unreadFriendCount"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.unreadFriendCount);
                    if (message.unreadGroupCount != null && Object.hasOwnProperty.call(message, "unreadGroupCount"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.unreadGroupCount);
                    if (message.latestFriendSeq != null && Object.hasOwnProperty.call(message, "latestFriendSeq"))
                        writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.latestFriendSeq);
                    if (message.latestGroupSeq != null && Object.hasOwnProperty.call(message, "latestGroupSeq"))
                        writer.uint32(/* id 5, wireType 0 =*/40).uint64(message.latestGroupSeq);
                    if (message.followingFriendSeq != null && Object.hasOwnProperty.call(message, "followingFriendSeq"))
                        writer.uint32(/* id 6, wireType 0 =*/48).uint64(message.followingFriendSeq);
                    if (message.followingGroupSeq != null && Object.hasOwnProperty.call(message, "followingGroupSeq"))
                        writer.uint32(/* id 7, wireType 0 =*/56).uint64(message.followingGroupSeq);
                    if (message.friendmsgs != null && message.friendmsgs.length)
                        for (let i = 0; i < message.friendmsgs.length; ++i)
                            $root.tencent.mobileim.structmsg.StructMsg.encode(message.friendmsgs[i], writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
                    if (message.groupmsgs != null && message.groupmsgs.length)
                        for (let i = 0; i < message.groupmsgs.length; ++i)
                            $root.tencent.mobileim.structmsg.StructMsg.encode(message.groupmsgs[i], writer.uint32(/* id 10, wireType 2 =*/82).fork()).ldelim();
                    if (message.msgRibbonFriend != null && Object.hasOwnProperty.call(message, "msgRibbonFriend"))
                        $root.tencent.mobileim.structmsg.StructMsg.encode(message.msgRibbonFriend, writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
                    if (message.msgRibbonGroup != null && Object.hasOwnProperty.call(message, "msgRibbonGroup"))
                        $root.tencent.mobileim.structmsg.StructMsg.encode(message.msgRibbonGroup, writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
                    if (message.msgDisplay != null && Object.hasOwnProperty.call(message, "msgDisplay"))
                        writer.uint32(/* id 13, wireType 2 =*/106).string(message.msgDisplay);
                    if (message.grpMsgDisplay != null && Object.hasOwnProperty.call(message, "grpMsgDisplay"))
                        writer.uint32(/* id 14, wireType 2 =*/114).string(message.grpMsgDisplay);
                    if (message.uint32Over != null && Object.hasOwnProperty.call(message, "uint32Over"))
                        writer.uint32(/* id 15, wireType 0 =*/120).uint32(message.uint32Over);
                    if (message.checktype != null && Object.hasOwnProperty.call(message, "checktype"))
                        writer.uint32(/* id 20, wireType 0 =*/160).int32(message.checktype);
                    if (message.bytesGameNick != null && Object.hasOwnProperty.call(message, "bytesGameNick"))
                        writer.uint32(/* id 100, wireType 2 =*/802).string(message.bytesGameNick);
                    if (message.bytesUndecidForQim != null && Object.hasOwnProperty.call(message, "bytesUndecidForQim"))
                        writer.uint32(/* id 101, wireType 2 =*/810).bytes(message.bytesUndecidForQim);
                    if (message.uint32UnReadCount3 != null && Object.hasOwnProperty.call(message, "uint32UnReadCount3"))
                        writer.uint32(/* id 102, wireType 0 =*/816).uint32(message.uint32UnReadCount3);
                    if (message.uint32HasSuspiciousFlag != null && Object.hasOwnProperty.call(message, "uint32HasSuspiciousFlag"))
                        writer.uint32(/* id 103, wireType 0 =*/824).uint32(message.uint32HasSuspiciousFlag);
                    return writer;
                };

                /**
                 * Encodes the specified RspSystemMsgNew message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgNew.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgNew} message RspSystemMsgNew message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspSystemMsgNew.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a RspSystemMsgNew message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgNew} RspSystemMsgNew
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspSystemMsgNew.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.RspSystemMsgNew();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.head = $root.tencent.mobileim.structmsg.RspHead.decode(reader, reader.uint32());
                                break;
                            }
                        case 2: {
                                message.unreadFriendCount = reader.uint32();
                                break;
                            }
                        case 3: {
                                message.unreadGroupCount = reader.uint32();
                                break;
                            }
                        case 4: {
                                message.latestFriendSeq = reader.uint64();
                                break;
                            }
                        case 5: {
                                message.latestGroupSeq = reader.uint64();
                                break;
                            }
                        case 6: {
                                message.followingFriendSeq = reader.uint64();
                                break;
                            }
                        case 7: {
                                message.followingGroupSeq = reader.uint64();
                                break;
                            }
                        case 9: {
                                if (!(message.friendmsgs && message.friendmsgs.length))
                                    message.friendmsgs = [];
                                message.friendmsgs.push($root.tencent.mobileim.structmsg.StructMsg.decode(reader, reader.uint32()));
                                break;
                            }
                        case 10: {
                                if (!(message.groupmsgs && message.groupmsgs.length))
                                    message.groupmsgs = [];
                                message.groupmsgs.push($root.tencent.mobileim.structmsg.StructMsg.decode(reader, reader.uint32()));
                                break;
                            }
                        case 11: {
                                message.msgRibbonFriend = $root.tencent.mobileim.structmsg.StructMsg.decode(reader, reader.uint32());
                                break;
                            }
                        case 12: {
                                message.msgRibbonGroup = $root.tencent.mobileim.structmsg.StructMsg.decode(reader, reader.uint32());
                                break;
                            }
                        case 13: {
                                message.msgDisplay = reader.string();
                                break;
                            }
                        case 14: {
                                message.grpMsgDisplay = reader.string();
                                break;
                            }
                        case 15: {
                                message.uint32Over = reader.uint32();
                                break;
                            }
                        case 20: {
                                message.checktype = reader.int32();
                                break;
                            }
                        case 100: {
                                message.bytesGameNick = reader.string();
                                break;
                            }
                        case 101: {
                                message.bytesUndecidForQim = reader.bytes();
                                break;
                            }
                        case 102: {
                                message.uint32UnReadCount3 = reader.uint32();
                                break;
                            }
                        case 103: {
                                message.uint32HasSuspiciousFlag = reader.uint32();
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
                 * Decodes a RspSystemMsgNew message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgNew} RspSystemMsgNew
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspSystemMsgNew.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a RspSystemMsgNew message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                RspSystemMsgNew.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.head != null && message.hasOwnProperty("head")) {
                        let error = $root.tencent.mobileim.structmsg.RspHead.verify(message.head);
                        if (error)
                            return "head." + error;
                    }
                    if (message.unreadFriendCount != null && message.hasOwnProperty("unreadFriendCount"))
                        if (!$util.isInteger(message.unreadFriendCount))
                            return "unreadFriendCount: integer expected";
                    if (message.unreadGroupCount != null && message.hasOwnProperty("unreadGroupCount"))
                        if (!$util.isInteger(message.unreadGroupCount))
                            return "unreadGroupCount: integer expected";
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (!$util.isInteger(message.latestFriendSeq) && !(message.latestFriendSeq && $util.isInteger(message.latestFriendSeq.low) && $util.isInteger(message.latestFriendSeq.high)))
                            return "latestFriendSeq: integer|Long expected";
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (!$util.isInteger(message.latestGroupSeq) && !(message.latestGroupSeq && $util.isInteger(message.latestGroupSeq.low) && $util.isInteger(message.latestGroupSeq.high)))
                            return "latestGroupSeq: integer|Long expected";
                    if (message.followingFriendSeq != null && message.hasOwnProperty("followingFriendSeq"))
                        if (!$util.isInteger(message.followingFriendSeq) && !(message.followingFriendSeq && $util.isInteger(message.followingFriendSeq.low) && $util.isInteger(message.followingFriendSeq.high)))
                            return "followingFriendSeq: integer|Long expected";
                    if (message.followingGroupSeq != null && message.hasOwnProperty("followingGroupSeq"))
                        if (!$util.isInteger(message.followingGroupSeq) && !(message.followingGroupSeq && $util.isInteger(message.followingGroupSeq.low) && $util.isInteger(message.followingGroupSeq.high)))
                            return "followingGroupSeq: integer|Long expected";
                    if (message.friendmsgs != null && message.hasOwnProperty("friendmsgs")) {
                        if (!Array.isArray(message.friendmsgs))
                            return "friendmsgs: array expected";
                        for (let i = 0; i < message.friendmsgs.length; ++i) {
                            let error = $root.tencent.mobileim.structmsg.StructMsg.verify(message.friendmsgs[i]);
                            if (error)
                                return "friendmsgs." + error;
                        }
                    }
                    if (message.groupmsgs != null && message.hasOwnProperty("groupmsgs")) {
                        if (!Array.isArray(message.groupmsgs))
                            return "groupmsgs: array expected";
                        for (let i = 0; i < message.groupmsgs.length; ++i) {
                            let error = $root.tencent.mobileim.structmsg.StructMsg.verify(message.groupmsgs[i]);
                            if (error)
                                return "groupmsgs." + error;
                        }
                    }
                    if (message.msgRibbonFriend != null && message.hasOwnProperty("msgRibbonFriend")) {
                        let error = $root.tencent.mobileim.structmsg.StructMsg.verify(message.msgRibbonFriend);
                        if (error)
                            return "msgRibbonFriend." + error;
                    }
                    if (message.msgRibbonGroup != null && message.hasOwnProperty("msgRibbonGroup")) {
                        let error = $root.tencent.mobileim.structmsg.StructMsg.verify(message.msgRibbonGroup);
                        if (error)
                            return "msgRibbonGroup." + error;
                    }
                    if (message.msgDisplay != null && message.hasOwnProperty("msgDisplay"))
                        if (!$util.isString(message.msgDisplay))
                            return "msgDisplay: string expected";
                    if (message.grpMsgDisplay != null && message.hasOwnProperty("grpMsgDisplay"))
                        if (!$util.isString(message.grpMsgDisplay))
                            return "grpMsgDisplay: string expected";
                    if (message.uint32Over != null && message.hasOwnProperty("uint32Over"))
                        if (!$util.isInteger(message.uint32Over))
                            return "uint32Over: integer expected";
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        switch (message.checktype) {
                        default:
                            return "checktype: enum value expected";
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                            break;
                        }
                    if (message.bytesGameNick != null && message.hasOwnProperty("bytesGameNick"))
                        if (!$util.isString(message.bytesGameNick))
                            return "bytesGameNick: string expected";
                    if (message.bytesUndecidForQim != null && message.hasOwnProperty("bytesUndecidForQim"))
                        if (!(message.bytesUndecidForQim && typeof message.bytesUndecidForQim.length === "number" || $util.isString(message.bytesUndecidForQim)))
                            return "bytesUndecidForQim: buffer expected";
                    if (message.uint32UnReadCount3 != null && message.hasOwnProperty("uint32UnReadCount3"))
                        if (!$util.isInteger(message.uint32UnReadCount3))
                            return "uint32UnReadCount3: integer expected";
                    if (message.uint32HasSuspiciousFlag != null && message.hasOwnProperty("uint32HasSuspiciousFlag"))
                        if (!$util.isInteger(message.uint32HasSuspiciousFlag))
                            return "uint32HasSuspiciousFlag: integer expected";
                    return null;
                };

                /**
                 * Creates a RspSystemMsgNew message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgNew} RspSystemMsgNew
                 */
                RspSystemMsgNew.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.RspSystemMsgNew)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.RspSystemMsgNew();
                    if (object.head != null) {
                        if (typeof object.head !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.RspSystemMsgNew.head: object expected");
                        message.head = $root.tencent.mobileim.structmsg.RspHead.fromObject(object.head);
                    }
                    if (object.unreadFriendCount != null)
                        message.unreadFriendCount = object.unreadFriendCount >>> 0;
                    if (object.unreadGroupCount != null)
                        message.unreadGroupCount = object.unreadGroupCount >>> 0;
                    if (object.latestFriendSeq != null)
                        if ($util.Long)
                            (message.latestFriendSeq = $util.Long.fromValue(object.latestFriendSeq)).unsigned = true;
                        else if (typeof object.latestFriendSeq === "string")
                            message.latestFriendSeq = parseInt(object.latestFriendSeq, 10);
                        else if (typeof object.latestFriendSeq === "number")
                            message.latestFriendSeq = object.latestFriendSeq;
                        else if (typeof object.latestFriendSeq === "object")
                            message.latestFriendSeq = new $util.LongBits(object.latestFriendSeq.low >>> 0, object.latestFriendSeq.high >>> 0).toNumber(true);
                    if (object.latestGroupSeq != null)
                        if ($util.Long)
                            (message.latestGroupSeq = $util.Long.fromValue(object.latestGroupSeq)).unsigned = true;
                        else if (typeof object.latestGroupSeq === "string")
                            message.latestGroupSeq = parseInt(object.latestGroupSeq, 10);
                        else if (typeof object.latestGroupSeq === "number")
                            message.latestGroupSeq = object.latestGroupSeq;
                        else if (typeof object.latestGroupSeq === "object")
                            message.latestGroupSeq = new $util.LongBits(object.latestGroupSeq.low >>> 0, object.latestGroupSeq.high >>> 0).toNumber(true);
                    if (object.followingFriendSeq != null)
                        if ($util.Long)
                            (message.followingFriendSeq = $util.Long.fromValue(object.followingFriendSeq)).unsigned = true;
                        else if (typeof object.followingFriendSeq === "string")
                            message.followingFriendSeq = parseInt(object.followingFriendSeq, 10);
                        else if (typeof object.followingFriendSeq === "number")
                            message.followingFriendSeq = object.followingFriendSeq;
                        else if (typeof object.followingFriendSeq === "object")
                            message.followingFriendSeq = new $util.LongBits(object.followingFriendSeq.low >>> 0, object.followingFriendSeq.high >>> 0).toNumber(true);
                    if (object.followingGroupSeq != null)
                        if ($util.Long)
                            (message.followingGroupSeq = $util.Long.fromValue(object.followingGroupSeq)).unsigned = true;
                        else if (typeof object.followingGroupSeq === "string")
                            message.followingGroupSeq = parseInt(object.followingGroupSeq, 10);
                        else if (typeof object.followingGroupSeq === "number")
                            message.followingGroupSeq = object.followingGroupSeq;
                        else if (typeof object.followingGroupSeq === "object")
                            message.followingGroupSeq = new $util.LongBits(object.followingGroupSeq.low >>> 0, object.followingGroupSeq.high >>> 0).toNumber(true);
                    if (object.friendmsgs) {
                        if (!Array.isArray(object.friendmsgs))
                            throw TypeError(".tencent.mobileim.structmsg.RspSystemMsgNew.friendmsgs: array expected");
                        message.friendmsgs = [];
                        for (let i = 0; i < object.friendmsgs.length; ++i) {
                            if (typeof object.friendmsgs[i] !== "object")
                                throw TypeError(".tencent.mobileim.structmsg.RspSystemMsgNew.friendmsgs: object expected");
                            message.friendmsgs[i] = $root.tencent.mobileim.structmsg.StructMsg.fromObject(object.friendmsgs[i]);
                        }
                    }
                    if (object.groupmsgs) {
                        if (!Array.isArray(object.groupmsgs))
                            throw TypeError(".tencent.mobileim.structmsg.RspSystemMsgNew.groupmsgs: array expected");
                        message.groupmsgs = [];
                        for (let i = 0; i < object.groupmsgs.length; ++i) {
                            if (typeof object.groupmsgs[i] !== "object")
                                throw TypeError(".tencent.mobileim.structmsg.RspSystemMsgNew.groupmsgs: object expected");
                            message.groupmsgs[i] = $root.tencent.mobileim.structmsg.StructMsg.fromObject(object.groupmsgs[i]);
                        }
                    }
                    if (object.msgRibbonFriend != null) {
                        if (typeof object.msgRibbonFriend !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.RspSystemMsgNew.msgRibbonFriend: object expected");
                        message.msgRibbonFriend = $root.tencent.mobileim.structmsg.StructMsg.fromObject(object.msgRibbonFriend);
                    }
                    if (object.msgRibbonGroup != null) {
                        if (typeof object.msgRibbonGroup !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.RspSystemMsgNew.msgRibbonGroup: object expected");
                        message.msgRibbonGroup = $root.tencent.mobileim.structmsg.StructMsg.fromObject(object.msgRibbonGroup);
                    }
                    if (object.msgDisplay != null)
                        message.msgDisplay = String(object.msgDisplay);
                    if (object.grpMsgDisplay != null)
                        message.grpMsgDisplay = String(object.grpMsgDisplay);
                    if (object.uint32Over != null)
                        message.uint32Over = object.uint32Over >>> 0;
                    switch (object.checktype) {
                    default:
                        if (typeof object.checktype === "number") {
                            message.checktype = object.checktype;
                            break;
                        }
                        break;
                    case "Check_Default":
                    case 1:
                        message.checktype = 1;
                        break;
                    case "Check_Friend":
                    case 2:
                        message.checktype = 2;
                        break;
                    case "Check_Group":
                    case 3:
                        message.checktype = 3;
                        break;
                    case "Check_Both":
                    case 4:
                        message.checktype = 4;
                        break;
                    }
                    if (object.bytesGameNick != null)
                        message.bytesGameNick = String(object.bytesGameNick);
                    if (object.bytesUndecidForQim != null)
                        if (typeof object.bytesUndecidForQim === "string")
                            $util.base64.decode(object.bytesUndecidForQim, message.bytesUndecidForQim = $util.newBuffer($util.base64.length(object.bytesUndecidForQim)), 0);
                        else if (object.bytesUndecidForQim.length >= 0)
                            message.bytesUndecidForQim = object.bytesUndecidForQim;
                    if (object.uint32UnReadCount3 != null)
                        message.uint32UnReadCount3 = object.uint32UnReadCount3 >>> 0;
                    if (object.uint32HasSuspiciousFlag != null)
                        message.uint32HasSuspiciousFlag = object.uint32HasSuspiciousFlag >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a RspSystemMsgNew message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @static
                 * @param {tencent.mobileim.structmsg.RspSystemMsgNew} message RspSystemMsgNew
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                RspSystemMsgNew.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.arrays || options.defaults) {
                        object.friendmsgs = [];
                        object.groupmsgs = [];
                    }
                    if (options.defaults) {
                        object.head = null;
                        object.unreadFriendCount = 0;
                        object.unreadGroupCount = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestFriendSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestFriendSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestGroupSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestGroupSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.followingFriendSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.followingFriendSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.followingGroupSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.followingGroupSeq = options.longs === String ? "0" : 0;
                        object.msgRibbonFriend = null;
                        object.msgRibbonGroup = null;
                        object.msgDisplay = "";
                        object.grpMsgDisplay = "";
                        object.uint32Over = 0;
                        object.checktype = options.enums === String ? "Check_Default" : 1;
                        object.bytesGameNick = "";
                        if (options.bytes === String)
                            object.bytesUndecidForQim = "";
                        else {
                            object.bytesUndecidForQim = [];
                            if (options.bytes !== Array)
                                object.bytesUndecidForQim = $util.newBuffer(object.bytesUndecidForQim);
                        }
                        object.uint32UnReadCount3 = 0;
                        object.uint32HasSuspiciousFlag = 0;
                    }
                    if (message.head != null && message.hasOwnProperty("head"))
                        object.head = $root.tencent.mobileim.structmsg.RspHead.toObject(message.head, options);
                    if (message.unreadFriendCount != null && message.hasOwnProperty("unreadFriendCount"))
                        object.unreadFriendCount = message.unreadFriendCount;
                    if (message.unreadGroupCount != null && message.hasOwnProperty("unreadGroupCount"))
                        object.unreadGroupCount = message.unreadGroupCount;
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (typeof message.latestFriendSeq === "number")
                            object.latestFriendSeq = options.longs === String ? String(message.latestFriendSeq) : message.latestFriendSeq;
                        else
                            object.latestFriendSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestFriendSeq) : options.longs === Number ? new $util.LongBits(message.latestFriendSeq.low >>> 0, message.latestFriendSeq.high >>> 0).toNumber(true) : message.latestFriendSeq;
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (typeof message.latestGroupSeq === "number")
                            object.latestGroupSeq = options.longs === String ? String(message.latestGroupSeq) : message.latestGroupSeq;
                        else
                            object.latestGroupSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestGroupSeq) : options.longs === Number ? new $util.LongBits(message.latestGroupSeq.low >>> 0, message.latestGroupSeq.high >>> 0).toNumber(true) : message.latestGroupSeq;
                    if (message.followingFriendSeq != null && message.hasOwnProperty("followingFriendSeq"))
                        if (typeof message.followingFriendSeq === "number")
                            object.followingFriendSeq = options.longs === String ? String(message.followingFriendSeq) : message.followingFriendSeq;
                        else
                            object.followingFriendSeq = options.longs === String ? $util.Long.prototype.toString.call(message.followingFriendSeq) : options.longs === Number ? new $util.LongBits(message.followingFriendSeq.low >>> 0, message.followingFriendSeq.high >>> 0).toNumber(true) : message.followingFriendSeq;
                    if (message.followingGroupSeq != null && message.hasOwnProperty("followingGroupSeq"))
                        if (typeof message.followingGroupSeq === "number")
                            object.followingGroupSeq = options.longs === String ? String(message.followingGroupSeq) : message.followingGroupSeq;
                        else
                            object.followingGroupSeq = options.longs === String ? $util.Long.prototype.toString.call(message.followingGroupSeq) : options.longs === Number ? new $util.LongBits(message.followingGroupSeq.low >>> 0, message.followingGroupSeq.high >>> 0).toNumber(true) : message.followingGroupSeq;
                    if (message.friendmsgs && message.friendmsgs.length) {
                        object.friendmsgs = [];
                        for (let j = 0; j < message.friendmsgs.length; ++j)
                            object.friendmsgs[j] = $root.tencent.mobileim.structmsg.StructMsg.toObject(message.friendmsgs[j], options);
                    }
                    if (message.groupmsgs && message.groupmsgs.length) {
                        object.groupmsgs = [];
                        for (let j = 0; j < message.groupmsgs.length; ++j)
                            object.groupmsgs[j] = $root.tencent.mobileim.structmsg.StructMsg.toObject(message.groupmsgs[j], options);
                    }
                    if (message.msgRibbonFriend != null && message.hasOwnProperty("msgRibbonFriend"))
                        object.msgRibbonFriend = $root.tencent.mobileim.structmsg.StructMsg.toObject(message.msgRibbonFriend, options);
                    if (message.msgRibbonGroup != null && message.hasOwnProperty("msgRibbonGroup"))
                        object.msgRibbonGroup = $root.tencent.mobileim.structmsg.StructMsg.toObject(message.msgRibbonGroup, options);
                    if (message.msgDisplay != null && message.hasOwnProperty("msgDisplay"))
                        object.msgDisplay = message.msgDisplay;
                    if (message.grpMsgDisplay != null && message.hasOwnProperty("grpMsgDisplay"))
                        object.grpMsgDisplay = message.grpMsgDisplay;
                    if (message.uint32Over != null && message.hasOwnProperty("uint32Over"))
                        object.uint32Over = message.uint32Over;
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        object.checktype = options.enums === String ? $root.tencent.mobileim.structmsg.CheckType[message.checktype] === undefined ? message.checktype : $root.tencent.mobileim.structmsg.CheckType[message.checktype] : message.checktype;
                    if (message.bytesGameNick != null && message.hasOwnProperty("bytesGameNick"))
                        object.bytesGameNick = message.bytesGameNick;
                    if (message.bytesUndecidForQim != null && message.hasOwnProperty("bytesUndecidForQim"))
                        object.bytesUndecidForQim = options.bytes === String ? $util.base64.encode(message.bytesUndecidForQim, 0, message.bytesUndecidForQim.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesUndecidForQim) : message.bytesUndecidForQim;
                    if (message.uint32UnReadCount3 != null && message.hasOwnProperty("uint32UnReadCount3"))
                        object.uint32UnReadCount3 = message.uint32UnReadCount3;
                    if (message.uint32HasSuspiciousFlag != null && message.hasOwnProperty("uint32HasSuspiciousFlag"))
                        object.uint32HasSuspiciousFlag = message.uint32HasSuspiciousFlag;
                    return object;
                };

                /**
                 * Converts this RspSystemMsgNew to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                RspSystemMsgNew.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for RspSystemMsgNew
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgNew
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                RspSystemMsgNew.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.RspSystemMsgNew";
                };

                return RspSystemMsgNew;
            })();

            structmsg.ReqNextSystemMsg = (function() {

                /**
                 * Properties of a ReqNextSystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IReqNextSystemMsg
                 * @property {number|null} [msgNum] ReqNextSystemMsg msgNum
                 * @property {number|Long|null} [followingFriendSeq] ReqNextSystemMsg followingFriendSeq
                 * @property {number|Long|null} [followingGroupSeq] ReqNextSystemMsg followingGroupSeq
                 * @property {tencent.mobileim.structmsg.CheckType|null} [checktype] ReqNextSystemMsg checktype
                 * @property {tencent.mobileim.structmsg.IFlagInfo|null} [flag] ReqNextSystemMsg flag
                 * @property {number|null} [language] ReqNextSystemMsg language
                 * @property {number|null} [version] ReqNextSystemMsg version
                 * @property {number|Long|null} [friendMsgTypeFlag] ReqNextSystemMsg friendMsgTypeFlag
                 * @property {number|null} [uint32ReqMsgType] ReqNextSystemMsg uint32ReqMsgType
                 * @property {number|null} [uint32NeedUid] ReqNextSystemMsg uint32NeedUid
                 */

                /**
                 * Constructs a new ReqNextSystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a ReqNextSystemMsg.
                 * @implements IReqNextSystemMsg
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IReqNextSystemMsg=} [properties] Properties to set
                 */
                function ReqNextSystemMsg(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * ReqNextSystemMsg msgNum.
                 * @member {number} msgNum
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.msgNum = 0;

                /**
                 * ReqNextSystemMsg followingFriendSeq.
                 * @member {number|Long} followingFriendSeq
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.followingFriendSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqNextSystemMsg followingGroupSeq.
                 * @member {number|Long} followingGroupSeq
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.followingGroupSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqNextSystemMsg checktype.
                 * @member {tencent.mobileim.structmsg.CheckType} checktype
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.checktype = 1;

                /**
                 * ReqNextSystemMsg flag.
                 * @member {tencent.mobileim.structmsg.IFlagInfo|null|undefined} flag
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.flag = null;

                /**
                 * ReqNextSystemMsg language.
                 * @member {number} language
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.language = 0;

                /**
                 * ReqNextSystemMsg version.
                 * @member {number} version
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.version = 0;

                /**
                 * ReqNextSystemMsg friendMsgTypeFlag.
                 * @member {number|Long} friendMsgTypeFlag
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.friendMsgTypeFlag = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqNextSystemMsg uint32ReqMsgType.
                 * @member {number} uint32ReqMsgType
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.uint32ReqMsgType = 0;

                /**
                 * ReqNextSystemMsg uint32NeedUid.
                 * @member {number} uint32NeedUid
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 */
                ReqNextSystemMsg.prototype.uint32NeedUid = 0;

                /**
                 * Creates a new ReqNextSystemMsg instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqNextSystemMsg=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.ReqNextSystemMsg} ReqNextSystemMsg instance
                 */
                ReqNextSystemMsg.create = function create(properties) {
                    return new ReqNextSystemMsg(properties);
                };

                /**
                 * Encodes the specified ReqNextSystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.ReqNextSystemMsg.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqNextSystemMsg} message ReqNextSystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqNextSystemMsg.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.msgNum != null && Object.hasOwnProperty.call(message, "msgNum"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.msgNum);
                    if (message.followingFriendSeq != null && Object.hasOwnProperty.call(message, "followingFriendSeq"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.followingFriendSeq);
                    if (message.followingGroupSeq != null && Object.hasOwnProperty.call(message, "followingGroupSeq"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.followingGroupSeq);
                    if (message.checktype != null && Object.hasOwnProperty.call(message, "checktype"))
                        writer.uint32(/* id 4, wireType 0 =*/32).int32(message.checktype);
                    if (message.flag != null && Object.hasOwnProperty.call(message, "flag"))
                        $root.tencent.mobileim.structmsg.FlagInfo.encode(message.flag, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
                    if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                        writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.language);
                    if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                        writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.version);
                    if (message.friendMsgTypeFlag != null && Object.hasOwnProperty.call(message, "friendMsgTypeFlag"))
                        writer.uint32(/* id 8, wireType 0 =*/64).uint64(message.friendMsgTypeFlag);
                    if (message.uint32ReqMsgType != null && Object.hasOwnProperty.call(message, "uint32ReqMsgType"))
                        writer.uint32(/* id 9, wireType 0 =*/72).uint32(message.uint32ReqMsgType);
                    if (message.uint32NeedUid != null && Object.hasOwnProperty.call(message, "uint32NeedUid"))
                        writer.uint32(/* id 16, wireType 0 =*/128).uint32(message.uint32NeedUid);
                    return writer;
                };

                /**
                 * Encodes the specified ReqNextSystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqNextSystemMsg.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqNextSystemMsg} message ReqNextSystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqNextSystemMsg.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a ReqNextSystemMsg message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.ReqNextSystemMsg} ReqNextSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqNextSystemMsg.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.ReqNextSystemMsg();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.msgNum = reader.uint32();
                                break;
                            }
                        case 2: {
                                message.followingFriendSeq = reader.uint64();
                                break;
                            }
                        case 3: {
                                message.followingGroupSeq = reader.uint64();
                                break;
                            }
                        case 4: {
                                message.checktype = reader.int32();
                                break;
                            }
                        case 5: {
                                message.flag = $root.tencent.mobileim.structmsg.FlagInfo.decode(reader, reader.uint32());
                                break;
                            }
                        case 6: {
                                message.language = reader.uint32();
                                break;
                            }
                        case 7: {
                                message.version = reader.uint32();
                                break;
                            }
                        case 8: {
                                message.friendMsgTypeFlag = reader.uint64();
                                break;
                            }
                        case 9: {
                                message.uint32ReqMsgType = reader.uint32();
                                break;
                            }
                        case 16: {
                                message.uint32NeedUid = reader.uint32();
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
                 * Decodes a ReqNextSystemMsg message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.ReqNextSystemMsg} ReqNextSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqNextSystemMsg.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a ReqNextSystemMsg message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ReqNextSystemMsg.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.msgNum != null && message.hasOwnProperty("msgNum"))
                        if (!$util.isInteger(message.msgNum))
                            return "msgNum: integer expected";
                    if (message.followingFriendSeq != null && message.hasOwnProperty("followingFriendSeq"))
                        if (!$util.isInteger(message.followingFriendSeq) && !(message.followingFriendSeq && $util.isInteger(message.followingFriendSeq.low) && $util.isInteger(message.followingFriendSeq.high)))
                            return "followingFriendSeq: integer|Long expected";
                    if (message.followingGroupSeq != null && message.hasOwnProperty("followingGroupSeq"))
                        if (!$util.isInteger(message.followingGroupSeq) && !(message.followingGroupSeq && $util.isInteger(message.followingGroupSeq.low) && $util.isInteger(message.followingGroupSeq.high)))
                            return "followingGroupSeq: integer|Long expected";
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        switch (message.checktype) {
                        default:
                            return "checktype: enum value expected";
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                            break;
                        }
                    if (message.flag != null && message.hasOwnProperty("flag")) {
                        let error = $root.tencent.mobileim.structmsg.FlagInfo.verify(message.flag);
                        if (error)
                            return "flag." + error;
                    }
                    if (message.language != null && message.hasOwnProperty("language"))
                        if (!$util.isInteger(message.language))
                            return "language: integer expected";
                    if (message.version != null && message.hasOwnProperty("version"))
                        if (!$util.isInteger(message.version))
                            return "version: integer expected";
                    if (message.friendMsgTypeFlag != null && message.hasOwnProperty("friendMsgTypeFlag"))
                        if (!$util.isInteger(message.friendMsgTypeFlag) && !(message.friendMsgTypeFlag && $util.isInteger(message.friendMsgTypeFlag.low) && $util.isInteger(message.friendMsgTypeFlag.high)))
                            return "friendMsgTypeFlag: integer|Long expected";
                    if (message.uint32ReqMsgType != null && message.hasOwnProperty("uint32ReqMsgType"))
                        if (!$util.isInteger(message.uint32ReqMsgType))
                            return "uint32ReqMsgType: integer expected";
                    if (message.uint32NeedUid != null && message.hasOwnProperty("uint32NeedUid"))
                        if (!$util.isInteger(message.uint32NeedUid))
                            return "uint32NeedUid: integer expected";
                    return null;
                };

                /**
                 * Creates a ReqNextSystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.ReqNextSystemMsg} ReqNextSystemMsg
                 */
                ReqNextSystemMsg.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.ReqNextSystemMsg)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.ReqNextSystemMsg();
                    if (object.msgNum != null)
                        message.msgNum = object.msgNum >>> 0;
                    if (object.followingFriendSeq != null)
                        if ($util.Long)
                            (message.followingFriendSeq = $util.Long.fromValue(object.followingFriendSeq)).unsigned = true;
                        else if (typeof object.followingFriendSeq === "string")
                            message.followingFriendSeq = parseInt(object.followingFriendSeq, 10);
                        else if (typeof object.followingFriendSeq === "number")
                            message.followingFriendSeq = object.followingFriendSeq;
                        else if (typeof object.followingFriendSeq === "object")
                            message.followingFriendSeq = new $util.LongBits(object.followingFriendSeq.low >>> 0, object.followingFriendSeq.high >>> 0).toNumber(true);
                    if (object.followingGroupSeq != null)
                        if ($util.Long)
                            (message.followingGroupSeq = $util.Long.fromValue(object.followingGroupSeq)).unsigned = true;
                        else if (typeof object.followingGroupSeq === "string")
                            message.followingGroupSeq = parseInt(object.followingGroupSeq, 10);
                        else if (typeof object.followingGroupSeq === "number")
                            message.followingGroupSeq = object.followingGroupSeq;
                        else if (typeof object.followingGroupSeq === "object")
                            message.followingGroupSeq = new $util.LongBits(object.followingGroupSeq.low >>> 0, object.followingGroupSeq.high >>> 0).toNumber(true);
                    switch (object.checktype) {
                    default:
                        if (typeof object.checktype === "number") {
                            message.checktype = object.checktype;
                            break;
                        }
                        break;
                    case "Check_Default":
                    case 1:
                        message.checktype = 1;
                        break;
                    case "Check_Friend":
                    case 2:
                        message.checktype = 2;
                        break;
                    case "Check_Group":
                    case 3:
                        message.checktype = 3;
                        break;
                    case "Check_Both":
                    case 4:
                        message.checktype = 4;
                        break;
                    }
                    if (object.flag != null) {
                        if (typeof object.flag !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.ReqNextSystemMsg.flag: object expected");
                        message.flag = $root.tencent.mobileim.structmsg.FlagInfo.fromObject(object.flag);
                    }
                    if (object.language != null)
                        message.language = object.language >>> 0;
                    if (object.version != null)
                        message.version = object.version >>> 0;
                    if (object.friendMsgTypeFlag != null)
                        if ($util.Long)
                            (message.friendMsgTypeFlag = $util.Long.fromValue(object.friendMsgTypeFlag)).unsigned = true;
                        else if (typeof object.friendMsgTypeFlag === "string")
                            message.friendMsgTypeFlag = parseInt(object.friendMsgTypeFlag, 10);
                        else if (typeof object.friendMsgTypeFlag === "number")
                            message.friendMsgTypeFlag = object.friendMsgTypeFlag;
                        else if (typeof object.friendMsgTypeFlag === "object")
                            message.friendMsgTypeFlag = new $util.LongBits(object.friendMsgTypeFlag.low >>> 0, object.friendMsgTypeFlag.high >>> 0).toNumber(true);
                    if (object.uint32ReqMsgType != null)
                        message.uint32ReqMsgType = object.uint32ReqMsgType >>> 0;
                    if (object.uint32NeedUid != null)
                        message.uint32NeedUid = object.uint32NeedUid >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a ReqNextSystemMsg message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.ReqNextSystemMsg} message ReqNextSystemMsg
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ReqNextSystemMsg.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.msgNum = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.followingFriendSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.followingFriendSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.followingGroupSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.followingGroupSeq = options.longs === String ? "0" : 0;
                        object.checktype = options.enums === String ? "Check_Default" : 1;
                        object.flag = null;
                        object.language = 0;
                        object.version = 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.friendMsgTypeFlag = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.friendMsgTypeFlag = options.longs === String ? "0" : 0;
                        object.uint32ReqMsgType = 0;
                        object.uint32NeedUid = 0;
                    }
                    if (message.msgNum != null && message.hasOwnProperty("msgNum"))
                        object.msgNum = message.msgNum;
                    if (message.followingFriendSeq != null && message.hasOwnProperty("followingFriendSeq"))
                        if (typeof message.followingFriendSeq === "number")
                            object.followingFriendSeq = options.longs === String ? String(message.followingFriendSeq) : message.followingFriendSeq;
                        else
                            object.followingFriendSeq = options.longs === String ? $util.Long.prototype.toString.call(message.followingFriendSeq) : options.longs === Number ? new $util.LongBits(message.followingFriendSeq.low >>> 0, message.followingFriendSeq.high >>> 0).toNumber(true) : message.followingFriendSeq;
                    if (message.followingGroupSeq != null && message.hasOwnProperty("followingGroupSeq"))
                        if (typeof message.followingGroupSeq === "number")
                            object.followingGroupSeq = options.longs === String ? String(message.followingGroupSeq) : message.followingGroupSeq;
                        else
                            object.followingGroupSeq = options.longs === String ? $util.Long.prototype.toString.call(message.followingGroupSeq) : options.longs === Number ? new $util.LongBits(message.followingGroupSeq.low >>> 0, message.followingGroupSeq.high >>> 0).toNumber(true) : message.followingGroupSeq;
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        object.checktype = options.enums === String ? $root.tencent.mobileim.structmsg.CheckType[message.checktype] === undefined ? message.checktype : $root.tencent.mobileim.structmsg.CheckType[message.checktype] : message.checktype;
                    if (message.flag != null && message.hasOwnProperty("flag"))
                        object.flag = $root.tencent.mobileim.structmsg.FlagInfo.toObject(message.flag, options);
                    if (message.language != null && message.hasOwnProperty("language"))
                        object.language = message.language;
                    if (message.version != null && message.hasOwnProperty("version"))
                        object.version = message.version;
                    if (message.friendMsgTypeFlag != null && message.hasOwnProperty("friendMsgTypeFlag"))
                        if (typeof message.friendMsgTypeFlag === "number")
                            object.friendMsgTypeFlag = options.longs === String ? String(message.friendMsgTypeFlag) : message.friendMsgTypeFlag;
                        else
                            object.friendMsgTypeFlag = options.longs === String ? $util.Long.prototype.toString.call(message.friendMsgTypeFlag) : options.longs === Number ? new $util.LongBits(message.friendMsgTypeFlag.low >>> 0, message.friendMsgTypeFlag.high >>> 0).toNumber(true) : message.friendMsgTypeFlag;
                    if (message.uint32ReqMsgType != null && message.hasOwnProperty("uint32ReqMsgType"))
                        object.uint32ReqMsgType = message.uint32ReqMsgType;
                    if (message.uint32NeedUid != null && message.hasOwnProperty("uint32NeedUid"))
                        object.uint32NeedUid = message.uint32NeedUid;
                    return object;
                };

                /**
                 * Converts this ReqNextSystemMsg to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ReqNextSystemMsg.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for ReqNextSystemMsg
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.ReqNextSystemMsg
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                ReqNextSystemMsg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.ReqNextSystemMsg";
                };

                return ReqNextSystemMsg;
            })();

            structmsg.RspNextSystemMsg = (function() {

                /**
                 * Properties of a RspNextSystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IRspNextSystemMsg
                 * @property {tencent.mobileim.structmsg.IRspHead|null} [head] RspNextSystemMsg head
                 * @property {Array.<tencent.mobileim.structmsg.IStructMsg>|null} [msgs] RspNextSystemMsg msgs
                 * @property {number|Long|null} [followingFriendSeq] RspNextSystemMsg followingFriendSeq
                 * @property {number|Long|null} [followingGroupSeq] RspNextSystemMsg followingGroupSeq
                 * @property {tencent.mobileim.structmsg.CheckType|null} [checktype] RspNextSystemMsg checktype
                 * @property {string|null} [bytesGameNick] RspNextSystemMsg bytesGameNick
                 * @property {Uint8Array|null} [bytesUndecidForQim] RspNextSystemMsg bytesUndecidForQim
                 * @property {number|null} [uint32UnReadCount3] RspNextSystemMsg uint32UnReadCount3
                 */

                /**
                 * Constructs a new RspNextSystemMsg.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a RspNextSystemMsg.
                 * @implements IRspNextSystemMsg
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IRspNextSystemMsg=} [properties] Properties to set
                 */
                function RspNextSystemMsg(properties) {
                    this.msgs = [];
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * RspNextSystemMsg head.
                 * @member {tencent.mobileim.structmsg.IRspHead|null|undefined} head
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @instance
                 */
                RspNextSystemMsg.prototype.head = null;

                /**
                 * RspNextSystemMsg msgs.
                 * @member {Array.<tencent.mobileim.structmsg.IStructMsg>} msgs
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @instance
                 */
                RspNextSystemMsg.prototype.msgs = $util.emptyArray;

                /**
                 * RspNextSystemMsg followingFriendSeq.
                 * @member {number|Long} followingFriendSeq
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @instance
                 */
                RspNextSystemMsg.prototype.followingFriendSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspNextSystemMsg followingGroupSeq.
                 * @member {number|Long} followingGroupSeq
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @instance
                 */
                RspNextSystemMsg.prototype.followingGroupSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * RspNextSystemMsg checktype.
                 * @member {tencent.mobileim.structmsg.CheckType} checktype
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @instance
                 */
                RspNextSystemMsg.prototype.checktype = 1;

                /**
                 * RspNextSystemMsg bytesGameNick.
                 * @member {string} bytesGameNick
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @instance
                 */
                RspNextSystemMsg.prototype.bytesGameNick = "";

                /**
                 * RspNextSystemMsg bytesUndecidForQim.
                 * @member {Uint8Array} bytesUndecidForQim
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @instance
                 */
                RspNextSystemMsg.prototype.bytesUndecidForQim = $util.newBuffer([]);

                /**
                 * RspNextSystemMsg uint32UnReadCount3.
                 * @member {number} uint32UnReadCount3
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @instance
                 */
                RspNextSystemMsg.prototype.uint32UnReadCount3 = 0;

                /**
                 * Creates a new RspNextSystemMsg instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspNextSystemMsg=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.RspNextSystemMsg} RspNextSystemMsg instance
                 */
                RspNextSystemMsg.create = function create(properties) {
                    return new RspNextSystemMsg(properties);
                };

                /**
                 * Encodes the specified RspNextSystemMsg message. Does not implicitly {@link tencent.mobileim.structmsg.RspNextSystemMsg.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspNextSystemMsg} message RspNextSystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspNextSystemMsg.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                        $root.tencent.mobileim.structmsg.RspHead.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                    if (message.msgs != null && message.msgs.length)
                        for (let i = 0; i < message.msgs.length; ++i)
                            $root.tencent.mobileim.structmsg.StructMsg.encode(message.msgs[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
                    if (message.followingFriendSeq != null && Object.hasOwnProperty.call(message, "followingFriendSeq"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.followingFriendSeq);
                    if (message.followingGroupSeq != null && Object.hasOwnProperty.call(message, "followingGroupSeq"))
                        writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.followingGroupSeq);
                    if (message.checktype != null && Object.hasOwnProperty.call(message, "checktype"))
                        writer.uint32(/* id 5, wireType 0 =*/40).int32(message.checktype);
                    if (message.bytesGameNick != null && Object.hasOwnProperty.call(message, "bytesGameNick"))
                        writer.uint32(/* id 100, wireType 2 =*/802).string(message.bytesGameNick);
                    if (message.bytesUndecidForQim != null && Object.hasOwnProperty.call(message, "bytesUndecidForQim"))
                        writer.uint32(/* id 101, wireType 2 =*/810).bytes(message.bytesUndecidForQim);
                    if (message.uint32UnReadCount3 != null && Object.hasOwnProperty.call(message, "uint32UnReadCount3"))
                        writer.uint32(/* id 102, wireType 0 =*/816).uint32(message.uint32UnReadCount3);
                    return writer;
                };

                /**
                 * Encodes the specified RspNextSystemMsg message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspNextSystemMsg.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspNextSystemMsg} message RspNextSystemMsg message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspNextSystemMsg.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a RspNextSystemMsg message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.RspNextSystemMsg} RspNextSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspNextSystemMsg.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.RspNextSystemMsg();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.head = $root.tencent.mobileim.structmsg.RspHead.decode(reader, reader.uint32());
                                break;
                            }
                        case 2: {
                                if (!(message.msgs && message.msgs.length))
                                    message.msgs = [];
                                message.msgs.push($root.tencent.mobileim.structmsg.StructMsg.decode(reader, reader.uint32()));
                                break;
                            }
                        case 3: {
                                message.followingFriendSeq = reader.uint64();
                                break;
                            }
                        case 4: {
                                message.followingGroupSeq = reader.uint64();
                                break;
                            }
                        case 5: {
                                message.checktype = reader.int32();
                                break;
                            }
                        case 100: {
                                message.bytesGameNick = reader.string();
                                break;
                            }
                        case 101: {
                                message.bytesUndecidForQim = reader.bytes();
                                break;
                            }
                        case 102: {
                                message.uint32UnReadCount3 = reader.uint32();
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
                 * Decodes a RspNextSystemMsg message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.RspNextSystemMsg} RspNextSystemMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspNextSystemMsg.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a RspNextSystemMsg message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                RspNextSystemMsg.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.head != null && message.hasOwnProperty("head")) {
                        let error = $root.tencent.mobileim.structmsg.RspHead.verify(message.head);
                        if (error)
                            return "head." + error;
                    }
                    if (message.msgs != null && message.hasOwnProperty("msgs")) {
                        if (!Array.isArray(message.msgs))
                            return "msgs: array expected";
                        for (let i = 0; i < message.msgs.length; ++i) {
                            let error = $root.tencent.mobileim.structmsg.StructMsg.verify(message.msgs[i]);
                            if (error)
                                return "msgs." + error;
                        }
                    }
                    if (message.followingFriendSeq != null && message.hasOwnProperty("followingFriendSeq"))
                        if (!$util.isInteger(message.followingFriendSeq) && !(message.followingFriendSeq && $util.isInteger(message.followingFriendSeq.low) && $util.isInteger(message.followingFriendSeq.high)))
                            return "followingFriendSeq: integer|Long expected";
                    if (message.followingGroupSeq != null && message.hasOwnProperty("followingGroupSeq"))
                        if (!$util.isInteger(message.followingGroupSeq) && !(message.followingGroupSeq && $util.isInteger(message.followingGroupSeq.low) && $util.isInteger(message.followingGroupSeq.high)))
                            return "followingGroupSeq: integer|Long expected";
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        switch (message.checktype) {
                        default:
                            return "checktype: enum value expected";
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                            break;
                        }
                    if (message.bytesGameNick != null && message.hasOwnProperty("bytesGameNick"))
                        if (!$util.isString(message.bytesGameNick))
                            return "bytesGameNick: string expected";
                    if (message.bytesUndecidForQim != null && message.hasOwnProperty("bytesUndecidForQim"))
                        if (!(message.bytesUndecidForQim && typeof message.bytesUndecidForQim.length === "number" || $util.isString(message.bytesUndecidForQim)))
                            return "bytesUndecidForQim: buffer expected";
                    if (message.uint32UnReadCount3 != null && message.hasOwnProperty("uint32UnReadCount3"))
                        if (!$util.isInteger(message.uint32UnReadCount3))
                            return "uint32UnReadCount3: integer expected";
                    return null;
                };

                /**
                 * Creates a RspNextSystemMsg message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.RspNextSystemMsg} RspNextSystemMsg
                 */
                RspNextSystemMsg.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.RspNextSystemMsg)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.RspNextSystemMsg();
                    if (object.head != null) {
                        if (typeof object.head !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.RspNextSystemMsg.head: object expected");
                        message.head = $root.tencent.mobileim.structmsg.RspHead.fromObject(object.head);
                    }
                    if (object.msgs) {
                        if (!Array.isArray(object.msgs))
                            throw TypeError(".tencent.mobileim.structmsg.RspNextSystemMsg.msgs: array expected");
                        message.msgs = [];
                        for (let i = 0; i < object.msgs.length; ++i) {
                            if (typeof object.msgs[i] !== "object")
                                throw TypeError(".tencent.mobileim.structmsg.RspNextSystemMsg.msgs: object expected");
                            message.msgs[i] = $root.tencent.mobileim.structmsg.StructMsg.fromObject(object.msgs[i]);
                        }
                    }
                    if (object.followingFriendSeq != null)
                        if ($util.Long)
                            (message.followingFriendSeq = $util.Long.fromValue(object.followingFriendSeq)).unsigned = true;
                        else if (typeof object.followingFriendSeq === "string")
                            message.followingFriendSeq = parseInt(object.followingFriendSeq, 10);
                        else if (typeof object.followingFriendSeq === "number")
                            message.followingFriendSeq = object.followingFriendSeq;
                        else if (typeof object.followingFriendSeq === "object")
                            message.followingFriendSeq = new $util.LongBits(object.followingFriendSeq.low >>> 0, object.followingFriendSeq.high >>> 0).toNumber(true);
                    if (object.followingGroupSeq != null)
                        if ($util.Long)
                            (message.followingGroupSeq = $util.Long.fromValue(object.followingGroupSeq)).unsigned = true;
                        else if (typeof object.followingGroupSeq === "string")
                            message.followingGroupSeq = parseInt(object.followingGroupSeq, 10);
                        else if (typeof object.followingGroupSeq === "number")
                            message.followingGroupSeq = object.followingGroupSeq;
                        else if (typeof object.followingGroupSeq === "object")
                            message.followingGroupSeq = new $util.LongBits(object.followingGroupSeq.low >>> 0, object.followingGroupSeq.high >>> 0).toNumber(true);
                    switch (object.checktype) {
                    default:
                        if (typeof object.checktype === "number") {
                            message.checktype = object.checktype;
                            break;
                        }
                        break;
                    case "Check_Default":
                    case 1:
                        message.checktype = 1;
                        break;
                    case "Check_Friend":
                    case 2:
                        message.checktype = 2;
                        break;
                    case "Check_Group":
                    case 3:
                        message.checktype = 3;
                        break;
                    case "Check_Both":
                    case 4:
                        message.checktype = 4;
                        break;
                    }
                    if (object.bytesGameNick != null)
                        message.bytesGameNick = String(object.bytesGameNick);
                    if (object.bytesUndecidForQim != null)
                        if (typeof object.bytesUndecidForQim === "string")
                            $util.base64.decode(object.bytesUndecidForQim, message.bytesUndecidForQim = $util.newBuffer($util.base64.length(object.bytesUndecidForQim)), 0);
                        else if (object.bytesUndecidForQim.length >= 0)
                            message.bytesUndecidForQim = object.bytesUndecidForQim;
                    if (object.uint32UnReadCount3 != null)
                        message.uint32UnReadCount3 = object.uint32UnReadCount3 >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a RspNextSystemMsg message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @static
                 * @param {tencent.mobileim.structmsg.RspNextSystemMsg} message RspNextSystemMsg
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                RspNextSystemMsg.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.arrays || options.defaults)
                        object.msgs = [];
                    if (options.defaults) {
                        object.head = null;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.followingFriendSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.followingFriendSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.followingGroupSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.followingGroupSeq = options.longs === String ? "0" : 0;
                        object.checktype = options.enums === String ? "Check_Default" : 1;
                        object.bytesGameNick = "";
                        if (options.bytes === String)
                            object.bytesUndecidForQim = "";
                        else {
                            object.bytesUndecidForQim = [];
                            if (options.bytes !== Array)
                                object.bytesUndecidForQim = $util.newBuffer(object.bytesUndecidForQim);
                        }
                        object.uint32UnReadCount3 = 0;
                    }
                    if (message.head != null && message.hasOwnProperty("head"))
                        object.head = $root.tencent.mobileim.structmsg.RspHead.toObject(message.head, options);
                    if (message.msgs && message.msgs.length) {
                        object.msgs = [];
                        for (let j = 0; j < message.msgs.length; ++j)
                            object.msgs[j] = $root.tencent.mobileim.structmsg.StructMsg.toObject(message.msgs[j], options);
                    }
                    if (message.followingFriendSeq != null && message.hasOwnProperty("followingFriendSeq"))
                        if (typeof message.followingFriendSeq === "number")
                            object.followingFriendSeq = options.longs === String ? String(message.followingFriendSeq) : message.followingFriendSeq;
                        else
                            object.followingFriendSeq = options.longs === String ? $util.Long.prototype.toString.call(message.followingFriendSeq) : options.longs === Number ? new $util.LongBits(message.followingFriendSeq.low >>> 0, message.followingFriendSeq.high >>> 0).toNumber(true) : message.followingFriendSeq;
                    if (message.followingGroupSeq != null && message.hasOwnProperty("followingGroupSeq"))
                        if (typeof message.followingGroupSeq === "number")
                            object.followingGroupSeq = options.longs === String ? String(message.followingGroupSeq) : message.followingGroupSeq;
                        else
                            object.followingGroupSeq = options.longs === String ? $util.Long.prototype.toString.call(message.followingGroupSeq) : options.longs === Number ? new $util.LongBits(message.followingGroupSeq.low >>> 0, message.followingGroupSeq.high >>> 0).toNumber(true) : message.followingGroupSeq;
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        object.checktype = options.enums === String ? $root.tencent.mobileim.structmsg.CheckType[message.checktype] === undefined ? message.checktype : $root.tencent.mobileim.structmsg.CheckType[message.checktype] : message.checktype;
                    if (message.bytesGameNick != null && message.hasOwnProperty("bytesGameNick"))
                        object.bytesGameNick = message.bytesGameNick;
                    if (message.bytesUndecidForQim != null && message.hasOwnProperty("bytesUndecidForQim"))
                        object.bytesUndecidForQim = options.bytes === String ? $util.base64.encode(message.bytesUndecidForQim, 0, message.bytesUndecidForQim.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesUndecidForQim) : message.bytesUndecidForQim;
                    if (message.uint32UnReadCount3 != null && message.hasOwnProperty("uint32UnReadCount3"))
                        object.uint32UnReadCount3 = message.uint32UnReadCount3;
                    return object;
                };

                /**
                 * Converts this RspNextSystemMsg to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                RspNextSystemMsg.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for RspNextSystemMsg
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.RspNextSystemMsg
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                RspNextSystemMsg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.RspNextSystemMsg";
                };

                return RspNextSystemMsg;
            })();

            structmsg.ReqSystemMsgRead = (function() {

                /**
                 * Properties of a ReqSystemMsgRead.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IReqSystemMsgRead
                 * @property {number|Long|null} [latestFriendSeq] ReqSystemMsgRead latestFriendSeq
                 * @property {number|Long|null} [latestGroupSeq] ReqSystemMsgRead latestGroupSeq
                 * @property {number|null} [type] ReqSystemMsgRead type
                 * @property {tencent.mobileim.structmsg.CheckType|null} [checktype] ReqSystemMsgRead checktype
                 * @property {number|null} [uint32ReqMsgType] ReqSystemMsgRead uint32ReqMsgType
                 */

                /**
                 * Constructs a new ReqSystemMsgRead.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a ReqSystemMsgRead.
                 * @implements IReqSystemMsgRead
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgRead=} [properties] Properties to set
                 */
                function ReqSystemMsgRead(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * ReqSystemMsgRead latestFriendSeq.
                 * @member {number|Long} latestFriendSeq
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @instance
                 */
                ReqSystemMsgRead.prototype.latestFriendSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqSystemMsgRead latestGroupSeq.
                 * @member {number|Long} latestGroupSeq
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @instance
                 */
                ReqSystemMsgRead.prototype.latestGroupSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqSystemMsgRead type.
                 * @member {number} type
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @instance
                 */
                ReqSystemMsgRead.prototype.type = 0;

                /**
                 * ReqSystemMsgRead checktype.
                 * @member {tencent.mobileim.structmsg.CheckType} checktype
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @instance
                 */
                ReqSystemMsgRead.prototype.checktype = 1;

                /**
                 * ReqSystemMsgRead uint32ReqMsgType.
                 * @member {number} uint32ReqMsgType
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @instance
                 */
                ReqSystemMsgRead.prototype.uint32ReqMsgType = 0;

                /**
                 * Creates a new ReqSystemMsgRead instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgRead=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgRead} ReqSystemMsgRead instance
                 */
                ReqSystemMsgRead.create = function create(properties) {
                    return new ReqSystemMsgRead(properties);
                };

                /**
                 * Encodes the specified ReqSystemMsgRead message. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgRead.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgRead} message ReqSystemMsgRead message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqSystemMsgRead.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.latestFriendSeq != null && Object.hasOwnProperty.call(message, "latestFriendSeq"))
                        writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.latestFriendSeq);
                    if (message.latestGroupSeq != null && Object.hasOwnProperty.call(message, "latestGroupSeq"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.latestGroupSeq);
                    if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.type);
                    if (message.checktype != null && Object.hasOwnProperty.call(message, "checktype"))
                        writer.uint32(/* id 4, wireType 0 =*/32).int32(message.checktype);
                    if (message.uint32ReqMsgType != null && Object.hasOwnProperty.call(message, "uint32ReqMsgType"))
                        writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.uint32ReqMsgType);
                    return writer;
                };

                /**
                 * Encodes the specified ReqSystemMsgRead message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgRead.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgRead} message ReqSystemMsgRead message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqSystemMsgRead.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a ReqSystemMsgRead message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgRead} ReqSystemMsgRead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqSystemMsgRead.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.ReqSystemMsgRead();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.latestFriendSeq = reader.uint64();
                                break;
                            }
                        case 2: {
                                message.latestGroupSeq = reader.uint64();
                                break;
                            }
                        case 3: {
                                message.type = reader.uint32();
                                break;
                            }
                        case 4: {
                                message.checktype = reader.int32();
                                break;
                            }
                        case 5: {
                                message.uint32ReqMsgType = reader.uint32();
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
                 * Decodes a ReqSystemMsgRead message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgRead} ReqSystemMsgRead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqSystemMsgRead.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a ReqSystemMsgRead message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ReqSystemMsgRead.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (!$util.isInteger(message.latestFriendSeq) && !(message.latestFriendSeq && $util.isInteger(message.latestFriendSeq.low) && $util.isInteger(message.latestFriendSeq.high)))
                            return "latestFriendSeq: integer|Long expected";
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (!$util.isInteger(message.latestGroupSeq) && !(message.latestGroupSeq && $util.isInteger(message.latestGroupSeq.low) && $util.isInteger(message.latestGroupSeq.high)))
                            return "latestGroupSeq: integer|Long expected";
                    if (message.type != null && message.hasOwnProperty("type"))
                        if (!$util.isInteger(message.type))
                            return "type: integer expected";
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        switch (message.checktype) {
                        default:
                            return "checktype: enum value expected";
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                            break;
                        }
                    if (message.uint32ReqMsgType != null && message.hasOwnProperty("uint32ReqMsgType"))
                        if (!$util.isInteger(message.uint32ReqMsgType))
                            return "uint32ReqMsgType: integer expected";
                    return null;
                };

                /**
                 * Creates a ReqSystemMsgRead message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgRead} ReqSystemMsgRead
                 */
                ReqSystemMsgRead.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.ReqSystemMsgRead)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.ReqSystemMsgRead();
                    if (object.latestFriendSeq != null)
                        if ($util.Long)
                            (message.latestFriendSeq = $util.Long.fromValue(object.latestFriendSeq)).unsigned = true;
                        else if (typeof object.latestFriendSeq === "string")
                            message.latestFriendSeq = parseInt(object.latestFriendSeq, 10);
                        else if (typeof object.latestFriendSeq === "number")
                            message.latestFriendSeq = object.latestFriendSeq;
                        else if (typeof object.latestFriendSeq === "object")
                            message.latestFriendSeq = new $util.LongBits(object.latestFriendSeq.low >>> 0, object.latestFriendSeq.high >>> 0).toNumber(true);
                    if (object.latestGroupSeq != null)
                        if ($util.Long)
                            (message.latestGroupSeq = $util.Long.fromValue(object.latestGroupSeq)).unsigned = true;
                        else if (typeof object.latestGroupSeq === "string")
                            message.latestGroupSeq = parseInt(object.latestGroupSeq, 10);
                        else if (typeof object.latestGroupSeq === "number")
                            message.latestGroupSeq = object.latestGroupSeq;
                        else if (typeof object.latestGroupSeq === "object")
                            message.latestGroupSeq = new $util.LongBits(object.latestGroupSeq.low >>> 0, object.latestGroupSeq.high >>> 0).toNumber(true);
                    if (object.type != null)
                        message.type = object.type >>> 0;
                    switch (object.checktype) {
                    default:
                        if (typeof object.checktype === "number") {
                            message.checktype = object.checktype;
                            break;
                        }
                        break;
                    case "Check_Default":
                    case 1:
                        message.checktype = 1;
                        break;
                    case "Check_Friend":
                    case 2:
                        message.checktype = 2;
                        break;
                    case "Check_Group":
                    case 3:
                        message.checktype = 3;
                        break;
                    case "Check_Both":
                    case 4:
                        message.checktype = 4;
                        break;
                    }
                    if (object.uint32ReqMsgType != null)
                        message.uint32ReqMsgType = object.uint32ReqMsgType >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a ReqSystemMsgRead message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @static
                 * @param {tencent.mobileim.structmsg.ReqSystemMsgRead} message ReqSystemMsgRead
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ReqSystemMsgRead.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestFriendSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestFriendSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.latestGroupSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.latestGroupSeq = options.longs === String ? "0" : 0;
                        object.type = 0;
                        object.checktype = options.enums === String ? "Check_Default" : 1;
                        object.uint32ReqMsgType = 0;
                    }
                    if (message.latestFriendSeq != null && message.hasOwnProperty("latestFriendSeq"))
                        if (typeof message.latestFriendSeq === "number")
                            object.latestFriendSeq = options.longs === String ? String(message.latestFriendSeq) : message.latestFriendSeq;
                        else
                            object.latestFriendSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestFriendSeq) : options.longs === Number ? new $util.LongBits(message.latestFriendSeq.low >>> 0, message.latestFriendSeq.high >>> 0).toNumber(true) : message.latestFriendSeq;
                    if (message.latestGroupSeq != null && message.hasOwnProperty("latestGroupSeq"))
                        if (typeof message.latestGroupSeq === "number")
                            object.latestGroupSeq = options.longs === String ? String(message.latestGroupSeq) : message.latestGroupSeq;
                        else
                            object.latestGroupSeq = options.longs === String ? $util.Long.prototype.toString.call(message.latestGroupSeq) : options.longs === Number ? new $util.LongBits(message.latestGroupSeq.low >>> 0, message.latestGroupSeq.high >>> 0).toNumber(true) : message.latestGroupSeq;
                    if (message.type != null && message.hasOwnProperty("type"))
                        object.type = message.type;
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        object.checktype = options.enums === String ? $root.tencent.mobileim.structmsg.CheckType[message.checktype] === undefined ? message.checktype : $root.tencent.mobileim.structmsg.CheckType[message.checktype] : message.checktype;
                    if (message.uint32ReqMsgType != null && message.hasOwnProperty("uint32ReqMsgType"))
                        object.uint32ReqMsgType = message.uint32ReqMsgType;
                    return object;
                };

                /**
                 * Converts this ReqSystemMsgRead to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ReqSystemMsgRead.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for ReqSystemMsgRead
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgRead
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                ReqSystemMsgRead.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.ReqSystemMsgRead";
                };

                return ReqSystemMsgRead;
            })();

            structmsg.RspSystemMsgRead = (function() {

                /**
                 * Properties of a RspSystemMsgRead.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IRspSystemMsgRead
                 * @property {tencent.mobileim.structmsg.IRspHead|null} [head] RspSystemMsgRead head
                 * @property {number|null} [type] RspSystemMsgRead type
                 * @property {tencent.mobileim.structmsg.CheckType|null} [checktype] RspSystemMsgRead checktype
                 */

                /**
                 * Constructs a new RspSystemMsgRead.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a RspSystemMsgRead.
                 * @implements IRspSystemMsgRead
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgRead=} [properties] Properties to set
                 */
                function RspSystemMsgRead(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * RspSystemMsgRead head.
                 * @member {tencent.mobileim.structmsg.IRspHead|null|undefined} head
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @instance
                 */
                RspSystemMsgRead.prototype.head = null;

                /**
                 * RspSystemMsgRead type.
                 * @member {number} type
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @instance
                 */
                RspSystemMsgRead.prototype.type = 0;

                /**
                 * RspSystemMsgRead checktype.
                 * @member {tencent.mobileim.structmsg.CheckType} checktype
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @instance
                 */
                RspSystemMsgRead.prototype.checktype = 1;

                /**
                 * Creates a new RspSystemMsgRead instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgRead=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgRead} RspSystemMsgRead instance
                 */
                RspSystemMsgRead.create = function create(properties) {
                    return new RspSystemMsgRead(properties);
                };

                /**
                 * Encodes the specified RspSystemMsgRead message. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgRead.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgRead} message RspSystemMsgRead message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspSystemMsgRead.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                        $root.tencent.mobileim.structmsg.RspHead.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                    if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.type);
                    if (message.checktype != null && Object.hasOwnProperty.call(message, "checktype"))
                        writer.uint32(/* id 3, wireType 0 =*/24).int32(message.checktype);
                    return writer;
                };

                /**
                 * Encodes the specified RspSystemMsgRead message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgRead.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgRead} message RspSystemMsgRead message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspSystemMsgRead.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a RspSystemMsgRead message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgRead} RspSystemMsgRead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspSystemMsgRead.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.RspSystemMsgRead();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.head = $root.tencent.mobileim.structmsg.RspHead.decode(reader, reader.uint32());
                                break;
                            }
                        case 2: {
                                message.type = reader.uint32();
                                break;
                            }
                        case 3: {
                                message.checktype = reader.int32();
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
                 * Decodes a RspSystemMsgRead message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgRead} RspSystemMsgRead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspSystemMsgRead.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a RspSystemMsgRead message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                RspSystemMsgRead.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.head != null && message.hasOwnProperty("head")) {
                        let error = $root.tencent.mobileim.structmsg.RspHead.verify(message.head);
                        if (error)
                            return "head." + error;
                    }
                    if (message.type != null && message.hasOwnProperty("type"))
                        if (!$util.isInteger(message.type))
                            return "type: integer expected";
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        switch (message.checktype) {
                        default:
                            return "checktype: enum value expected";
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                            break;
                        }
                    return null;
                };

                /**
                 * Creates a RspSystemMsgRead message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgRead} RspSystemMsgRead
                 */
                RspSystemMsgRead.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.RspSystemMsgRead)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.RspSystemMsgRead();
                    if (object.head != null) {
                        if (typeof object.head !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.RspSystemMsgRead.head: object expected");
                        message.head = $root.tencent.mobileim.structmsg.RspHead.fromObject(object.head);
                    }
                    if (object.type != null)
                        message.type = object.type >>> 0;
                    switch (object.checktype) {
                    default:
                        if (typeof object.checktype === "number") {
                            message.checktype = object.checktype;
                            break;
                        }
                        break;
                    case "Check_Default":
                    case 1:
                        message.checktype = 1;
                        break;
                    case "Check_Friend":
                    case 2:
                        message.checktype = 2;
                        break;
                    case "Check_Group":
                    case 3:
                        message.checktype = 3;
                        break;
                    case "Check_Both":
                    case 4:
                        message.checktype = 4;
                        break;
                    }
                    return message;
                };

                /**
                 * Creates a plain object from a RspSystemMsgRead message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @static
                 * @param {tencent.mobileim.structmsg.RspSystemMsgRead} message RspSystemMsgRead
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                RspSystemMsgRead.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.head = null;
                        object.type = 0;
                        object.checktype = options.enums === String ? "Check_Default" : 1;
                    }
                    if (message.head != null && message.hasOwnProperty("head"))
                        object.head = $root.tencent.mobileim.structmsg.RspHead.toObject(message.head, options);
                    if (message.type != null && message.hasOwnProperty("type"))
                        object.type = message.type;
                    if (message.checktype != null && message.hasOwnProperty("checktype"))
                        object.checktype = options.enums === String ? $root.tencent.mobileim.structmsg.CheckType[message.checktype] === undefined ? message.checktype : $root.tencent.mobileim.structmsg.CheckType[message.checktype] : message.checktype;
                    return object;
                };

                /**
                 * Converts this RspSystemMsgRead to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                RspSystemMsgRead.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for RspSystemMsgRead
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgRead
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                RspSystemMsgRead.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.RspSystemMsgRead";
                };

                return RspSystemMsgRead;
            })();

            structmsg.ReqSystemMsgAction = (function() {

                /**
                 * Properties of a ReqSystemMsgAction.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IReqSystemMsgAction
                 * @property {tencent.mobileim.structmsg.StructMsgType|null} [msgType] ReqSystemMsgAction msgType
                 * @property {number|Long|null} [msgSeq] ReqSystemMsgAction msgSeq
                 * @property {number|Long|null} [reqUin] ReqSystemMsgAction reqUin
                 * @property {number|null} [subType] ReqSystemMsgAction subType
                 * @property {number|null} [srcId] ReqSystemMsgAction srcId
                 * @property {number|null} [subSrcId] ReqSystemMsgAction subSrcId
                 * @property {number|null} [groupMsgType] ReqSystemMsgAction groupMsgType
                 * @property {tencent.mobileim.structmsg.ISystemMsgActionInfo|null} [actionInfo] ReqSystemMsgAction actionInfo
                 * @property {number|null} [language] ReqSystemMsgAction language
                 */

                /**
                 * Constructs a new ReqSystemMsgAction.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a ReqSystemMsgAction.
                 * @implements IReqSystemMsgAction
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgAction=} [properties] Properties to set
                 */
                function ReqSystemMsgAction(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * ReqSystemMsgAction msgType.
                 * @member {tencent.mobileim.structmsg.StructMsgType} msgType
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 */
                ReqSystemMsgAction.prototype.msgType = 1;

                /**
                 * ReqSystemMsgAction msgSeq.
                 * @member {number|Long} msgSeq
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 */
                ReqSystemMsgAction.prototype.msgSeq = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqSystemMsgAction reqUin.
                 * @member {number|Long} reqUin
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 */
                ReqSystemMsgAction.prototype.reqUin = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

                /**
                 * ReqSystemMsgAction subType.
                 * @member {number} subType
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 */
                ReqSystemMsgAction.prototype.subType = 0;

                /**
                 * ReqSystemMsgAction srcId.
                 * @member {number} srcId
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 */
                ReqSystemMsgAction.prototype.srcId = 0;

                /**
                 * ReqSystemMsgAction subSrcId.
                 * @member {number} subSrcId
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 */
                ReqSystemMsgAction.prototype.subSrcId = 0;

                /**
                 * ReqSystemMsgAction groupMsgType.
                 * @member {number} groupMsgType
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 */
                ReqSystemMsgAction.prototype.groupMsgType = 0;

                /**
                 * ReqSystemMsgAction actionInfo.
                 * @member {tencent.mobileim.structmsg.ISystemMsgActionInfo|null|undefined} actionInfo
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 */
                ReqSystemMsgAction.prototype.actionInfo = null;

                /**
                 * ReqSystemMsgAction language.
                 * @member {number} language
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 */
                ReqSystemMsgAction.prototype.language = 0;

                /**
                 * Creates a new ReqSystemMsgAction instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgAction=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgAction} ReqSystemMsgAction instance
                 */
                ReqSystemMsgAction.create = function create(properties) {
                    return new ReqSystemMsgAction(properties);
                };

                /**
                 * Encodes the specified ReqSystemMsgAction message. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgAction.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgAction} message ReqSystemMsgAction message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqSystemMsgAction.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.msgType != null && Object.hasOwnProperty.call(message, "msgType"))
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.msgType);
                    if (message.msgSeq != null && Object.hasOwnProperty.call(message, "msgSeq"))
                        writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.msgSeq);
                    if (message.reqUin != null && Object.hasOwnProperty.call(message, "reqUin"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.reqUin);
                    if (message.subType != null && Object.hasOwnProperty.call(message, "subType"))
                        writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.subType);
                    if (message.srcId != null && Object.hasOwnProperty.call(message, "srcId"))
                        writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.srcId);
                    if (message.subSrcId != null && Object.hasOwnProperty.call(message, "subSrcId"))
                        writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.subSrcId);
                    if (message.groupMsgType != null && Object.hasOwnProperty.call(message, "groupMsgType"))
                        writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.groupMsgType);
                    if (message.actionInfo != null && Object.hasOwnProperty.call(message, "actionInfo"))
                        $root.tencent.mobileim.structmsg.SystemMsgActionInfo.encode(message.actionInfo, writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
                    if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                        writer.uint32(/* id 9, wireType 0 =*/72).uint32(message.language);
                    return writer;
                };

                /**
                 * Encodes the specified ReqSystemMsgAction message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.ReqSystemMsgAction.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.IReqSystemMsgAction} message ReqSystemMsgAction message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                ReqSystemMsgAction.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a ReqSystemMsgAction message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgAction} ReqSystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqSystemMsgAction.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.ReqSystemMsgAction();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.msgType = reader.int32();
                                break;
                            }
                        case 2: {
                                message.msgSeq = reader.uint64();
                                break;
                            }
                        case 3: {
                                message.reqUin = reader.uint64();
                                break;
                            }
                        case 4: {
                                message.subType = reader.uint32();
                                break;
                            }
                        case 5: {
                                message.srcId = reader.uint32();
                                break;
                            }
                        case 6: {
                                message.subSrcId = reader.uint32();
                                break;
                            }
                        case 7: {
                                message.groupMsgType = reader.uint32();
                                break;
                            }
                        case 8: {
                                message.actionInfo = $root.tencent.mobileim.structmsg.SystemMsgActionInfo.decode(reader, reader.uint32());
                                break;
                            }
                        case 9: {
                                message.language = reader.uint32();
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
                 * Decodes a ReqSystemMsgAction message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgAction} ReqSystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                ReqSystemMsgAction.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a ReqSystemMsgAction message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                ReqSystemMsgAction.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.msgType != null && message.hasOwnProperty("msgType"))
                        switch (message.msgType) {
                        default:
                            return "msgType: enum value expected";
                        case 1:
                        case 2:
                            break;
                        }
                    if (message.msgSeq != null && message.hasOwnProperty("msgSeq"))
                        if (!$util.isInteger(message.msgSeq) && !(message.msgSeq && $util.isInteger(message.msgSeq.low) && $util.isInteger(message.msgSeq.high)))
                            return "msgSeq: integer|Long expected";
                    if (message.reqUin != null && message.hasOwnProperty("reqUin"))
                        if (!$util.isInteger(message.reqUin) && !(message.reqUin && $util.isInteger(message.reqUin.low) && $util.isInteger(message.reqUin.high)))
                            return "reqUin: integer|Long expected";
                    if (message.subType != null && message.hasOwnProperty("subType"))
                        if (!$util.isInteger(message.subType))
                            return "subType: integer expected";
                    if (message.srcId != null && message.hasOwnProperty("srcId"))
                        if (!$util.isInteger(message.srcId))
                            return "srcId: integer expected";
                    if (message.subSrcId != null && message.hasOwnProperty("subSrcId"))
                        if (!$util.isInteger(message.subSrcId))
                            return "subSrcId: integer expected";
                    if (message.groupMsgType != null && message.hasOwnProperty("groupMsgType"))
                        if (!$util.isInteger(message.groupMsgType))
                            return "groupMsgType: integer expected";
                    if (message.actionInfo != null && message.hasOwnProperty("actionInfo")) {
                        let error = $root.tencent.mobileim.structmsg.SystemMsgActionInfo.verify(message.actionInfo);
                        if (error)
                            return "actionInfo." + error;
                    }
                    if (message.language != null && message.hasOwnProperty("language"))
                        if (!$util.isInteger(message.language))
                            return "language: integer expected";
                    return null;
                };

                /**
                 * Creates a ReqSystemMsgAction message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.ReqSystemMsgAction} ReqSystemMsgAction
                 */
                ReqSystemMsgAction.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.ReqSystemMsgAction)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.ReqSystemMsgAction();
                    switch (object.msgType) {
                    default:
                        if (typeof object.msgType === "number") {
                            message.msgType = object.msgType;
                            break;
                        }
                        break;
                    case "SYSTEM_MSG_Friend":
                    case 1:
                        message.msgType = 1;
                        break;
                    case "SYSTEM_MSG_GROUP":
                    case 2:
                        message.msgType = 2;
                        break;
                    }
                    if (object.msgSeq != null)
                        if ($util.Long)
                            (message.msgSeq = $util.Long.fromValue(object.msgSeq)).unsigned = true;
                        else if (typeof object.msgSeq === "string")
                            message.msgSeq = parseInt(object.msgSeq, 10);
                        else if (typeof object.msgSeq === "number")
                            message.msgSeq = object.msgSeq;
                        else if (typeof object.msgSeq === "object")
                            message.msgSeq = new $util.LongBits(object.msgSeq.low >>> 0, object.msgSeq.high >>> 0).toNumber(true);
                    if (object.reqUin != null)
                        if ($util.Long)
                            (message.reqUin = $util.Long.fromValue(object.reqUin)).unsigned = true;
                        else if (typeof object.reqUin === "string")
                            message.reqUin = parseInt(object.reqUin, 10);
                        else if (typeof object.reqUin === "number")
                            message.reqUin = object.reqUin;
                        else if (typeof object.reqUin === "object")
                            message.reqUin = new $util.LongBits(object.reqUin.low >>> 0, object.reqUin.high >>> 0).toNumber(true);
                    if (object.subType != null)
                        message.subType = object.subType >>> 0;
                    if (object.srcId != null)
                        message.srcId = object.srcId >>> 0;
                    if (object.subSrcId != null)
                        message.subSrcId = object.subSrcId >>> 0;
                    if (object.groupMsgType != null)
                        message.groupMsgType = object.groupMsgType >>> 0;
                    if (object.actionInfo != null) {
                        if (typeof object.actionInfo !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.ReqSystemMsgAction.actionInfo: object expected");
                        message.actionInfo = $root.tencent.mobileim.structmsg.SystemMsgActionInfo.fromObject(object.actionInfo);
                    }
                    if (object.language != null)
                        message.language = object.language >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a ReqSystemMsgAction message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.ReqSystemMsgAction} message ReqSystemMsgAction
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                ReqSystemMsgAction.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.msgType = options.enums === String ? "SYSTEM_MSG_Friend" : 1;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.msgSeq = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.msgSeq = options.longs === String ? "0" : 0;
                        if ($util.Long) {
                            let long = new $util.Long(0, 0, true);
                            object.reqUin = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                        } else
                            object.reqUin = options.longs === String ? "0" : 0;
                        object.subType = 0;
                        object.srcId = 0;
                        object.subSrcId = 0;
                        object.groupMsgType = 0;
                        object.actionInfo = null;
                        object.language = 0;
                    }
                    if (message.msgType != null && message.hasOwnProperty("msgType"))
                        object.msgType = options.enums === String ? $root.tencent.mobileim.structmsg.StructMsgType[message.msgType] === undefined ? message.msgType : $root.tencent.mobileim.structmsg.StructMsgType[message.msgType] : message.msgType;
                    if (message.msgSeq != null && message.hasOwnProperty("msgSeq"))
                        if (typeof message.msgSeq === "number")
                            object.msgSeq = options.longs === String ? String(message.msgSeq) : message.msgSeq;
                        else
                            object.msgSeq = options.longs === String ? $util.Long.prototype.toString.call(message.msgSeq) : options.longs === Number ? new $util.LongBits(message.msgSeq.low >>> 0, message.msgSeq.high >>> 0).toNumber(true) : message.msgSeq;
                    if (message.reqUin != null && message.hasOwnProperty("reqUin"))
                        if (typeof message.reqUin === "number")
                            object.reqUin = options.longs === String ? String(message.reqUin) : message.reqUin;
                        else
                            object.reqUin = options.longs === String ? $util.Long.prototype.toString.call(message.reqUin) : options.longs === Number ? new $util.LongBits(message.reqUin.low >>> 0, message.reqUin.high >>> 0).toNumber(true) : message.reqUin;
                    if (message.subType != null && message.hasOwnProperty("subType"))
                        object.subType = message.subType;
                    if (message.srcId != null && message.hasOwnProperty("srcId"))
                        object.srcId = message.srcId;
                    if (message.subSrcId != null && message.hasOwnProperty("subSrcId"))
                        object.subSrcId = message.subSrcId;
                    if (message.groupMsgType != null && message.hasOwnProperty("groupMsgType"))
                        object.groupMsgType = message.groupMsgType;
                    if (message.actionInfo != null && message.hasOwnProperty("actionInfo"))
                        object.actionInfo = $root.tencent.mobileim.structmsg.SystemMsgActionInfo.toObject(message.actionInfo, options);
                    if (message.language != null && message.hasOwnProperty("language"))
                        object.language = message.language;
                    return object;
                };

                /**
                 * Converts this ReqSystemMsgAction to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                ReqSystemMsgAction.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for ReqSystemMsgAction
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.ReqSystemMsgAction
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                ReqSystemMsgAction.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.ReqSystemMsgAction";
                };

                return ReqSystemMsgAction;
            })();

            structmsg.RspSystemMsgAction = (function() {

                /**
                 * Properties of a RspSystemMsgAction.
                 * @memberof tencent.mobileim.structmsg
                 * @interface IRspSystemMsgAction
                 * @property {tencent.mobileim.structmsg.IRspHead|null} [head] RspSystemMsgAction head
                 * @property {string|null} [msgDetail] RspSystemMsgAction msgDetail
                 * @property {number|null} [type] RspSystemMsgAction type
                 * @property {string|null} [msgInvalidDecided] RspSystemMsgAction msgInvalidDecided
                 * @property {number|null} [remarkResult] RspSystemMsgAction remarkResult
                 */

                /**
                 * Constructs a new RspSystemMsgAction.
                 * @memberof tencent.mobileim.structmsg
                 * @classdesc Represents a RspSystemMsgAction.
                 * @implements IRspSystemMsgAction
                 * @constructor
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgAction=} [properties] Properties to set
                 */
                function RspSystemMsgAction(properties) {
                    if (properties)
                        for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null)
                                this[keys[i]] = properties[keys[i]];
                }

                /**
                 * RspSystemMsgAction head.
                 * @member {tencent.mobileim.structmsg.IRspHead|null|undefined} head
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @instance
                 */
                RspSystemMsgAction.prototype.head = null;

                /**
                 * RspSystemMsgAction msgDetail.
                 * @member {string} msgDetail
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @instance
                 */
                RspSystemMsgAction.prototype.msgDetail = "";

                /**
                 * RspSystemMsgAction type.
                 * @member {number} type
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @instance
                 */
                RspSystemMsgAction.prototype.type = 0;

                /**
                 * RspSystemMsgAction msgInvalidDecided.
                 * @member {string} msgInvalidDecided
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @instance
                 */
                RspSystemMsgAction.prototype.msgInvalidDecided = "";

                /**
                 * RspSystemMsgAction remarkResult.
                 * @member {number} remarkResult
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @instance
                 */
                RspSystemMsgAction.prototype.remarkResult = 0;

                /**
                 * Creates a new RspSystemMsgAction instance using the specified properties.
                 * @function create
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgAction=} [properties] Properties to set
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgAction} RspSystemMsgAction instance
                 */
                RspSystemMsgAction.create = function create(properties) {
                    return new RspSystemMsgAction(properties);
                };

                /**
                 * Encodes the specified RspSystemMsgAction message. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgAction.verify|verify} messages.
                 * @function encode
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgAction} message RspSystemMsgAction message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspSystemMsgAction.encode = function encode(message, writer) {
                    if (!writer)
                        writer = $Writer.create();
                    if (message.head != null && Object.hasOwnProperty.call(message, "head"))
                        $root.tencent.mobileim.structmsg.RspHead.encode(message.head, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
                    if (message.msgDetail != null && Object.hasOwnProperty.call(message, "msgDetail"))
                        writer.uint32(/* id 2, wireType 2 =*/18).string(message.msgDetail);
                    if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                        writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.type);
                    if (message.msgInvalidDecided != null && Object.hasOwnProperty.call(message, "msgInvalidDecided"))
                        writer.uint32(/* id 5, wireType 2 =*/42).string(message.msgInvalidDecided);
                    if (message.remarkResult != null && Object.hasOwnProperty.call(message, "remarkResult"))
                        writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.remarkResult);
                    return writer;
                };

                /**
                 * Encodes the specified RspSystemMsgAction message, length delimited. Does not implicitly {@link tencent.mobileim.structmsg.RspSystemMsgAction.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.IRspSystemMsgAction} message RspSystemMsgAction message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                RspSystemMsgAction.encodeDelimited = function encodeDelimited(message, writer) {
                    return this.encode(message, writer).ldelim();
                };

                /**
                 * Decodes a RspSystemMsgAction message from the specified reader or buffer.
                 * @function decode
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgAction} RspSystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspSystemMsgAction.decode = function decode(reader, length) {
                    if (!(reader instanceof $Reader))
                        reader = $Reader.create(reader);
                    let end = length === undefined ? reader.len : reader.pos + length, message = new $root.tencent.mobileim.structmsg.RspSystemMsgAction();
                    while (reader.pos < end) {
                        let tag = reader.uint32();
                        switch (tag >>> 3) {
                        case 1: {
                                message.head = $root.tencent.mobileim.structmsg.RspHead.decode(reader, reader.uint32());
                                break;
                            }
                        case 2: {
                                message.msgDetail = reader.string();
                                break;
                            }
                        case 3: {
                                message.type = reader.uint32();
                                break;
                            }
                        case 5: {
                                message.msgInvalidDecided = reader.string();
                                break;
                            }
                        case 6: {
                                message.remarkResult = reader.uint32();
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
                 * Decodes a RspSystemMsgAction message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgAction} RspSystemMsgAction
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                RspSystemMsgAction.decodeDelimited = function decodeDelimited(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.uint32());
                };

                /**
                 * Verifies a RspSystemMsgAction message.
                 * @function verify
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                RspSystemMsgAction.verify = function verify(message) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (message.head != null && message.hasOwnProperty("head")) {
                        let error = $root.tencent.mobileim.structmsg.RspHead.verify(message.head);
                        if (error)
                            return "head." + error;
                    }
                    if (message.msgDetail != null && message.hasOwnProperty("msgDetail"))
                        if (!$util.isString(message.msgDetail))
                            return "msgDetail: string expected";
                    if (message.type != null && message.hasOwnProperty("type"))
                        if (!$util.isInteger(message.type))
                            return "type: integer expected";
                    if (message.msgInvalidDecided != null && message.hasOwnProperty("msgInvalidDecided"))
                        if (!$util.isString(message.msgInvalidDecided))
                            return "msgInvalidDecided: string expected";
                    if (message.remarkResult != null && message.hasOwnProperty("remarkResult"))
                        if (!$util.isInteger(message.remarkResult))
                            return "remarkResult: integer expected";
                    return null;
                };

                /**
                 * Creates a RspSystemMsgAction message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {tencent.mobileim.structmsg.RspSystemMsgAction} RspSystemMsgAction
                 */
                RspSystemMsgAction.fromObject = function fromObject(object) {
                    if (object instanceof $root.tencent.mobileim.structmsg.RspSystemMsgAction)
                        return object;
                    let message = new $root.tencent.mobileim.structmsg.RspSystemMsgAction();
                    if (object.head != null) {
                        if (typeof object.head !== "object")
                            throw TypeError(".tencent.mobileim.structmsg.RspSystemMsgAction.head: object expected");
                        message.head = $root.tencent.mobileim.structmsg.RspHead.fromObject(object.head);
                    }
                    if (object.msgDetail != null)
                        message.msgDetail = String(object.msgDetail);
                    if (object.type != null)
                        message.type = object.type >>> 0;
                    if (object.msgInvalidDecided != null)
                        message.msgInvalidDecided = String(object.msgInvalidDecided);
                    if (object.remarkResult != null)
                        message.remarkResult = object.remarkResult >>> 0;
                    return message;
                };

                /**
                 * Creates a plain object from a RspSystemMsgAction message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @static
                 * @param {tencent.mobileim.structmsg.RspSystemMsgAction} message RspSystemMsgAction
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                RspSystemMsgAction.toObject = function toObject(message, options) {
                    if (!options)
                        options = {};
                    let object = {};
                    if (options.defaults) {
                        object.head = null;
                        object.msgDetail = "";
                        object.type = 0;
                        object.msgInvalidDecided = "";
                        object.remarkResult = 0;
                    }
                    if (message.head != null && message.hasOwnProperty("head"))
                        object.head = $root.tencent.mobileim.structmsg.RspHead.toObject(message.head, options);
                    if (message.msgDetail != null && message.hasOwnProperty("msgDetail"))
                        object.msgDetail = message.msgDetail;
                    if (message.type != null && message.hasOwnProperty("type"))
                        object.type = message.type;
                    if (message.msgInvalidDecided != null && message.hasOwnProperty("msgInvalidDecided"))
                        object.msgInvalidDecided = message.msgInvalidDecided;
                    if (message.remarkResult != null && message.hasOwnProperty("remarkResult"))
                        object.remarkResult = message.remarkResult;
                    return object;
                };

                /**
                 * Converts this RspSystemMsgAction to JSON.
                 * @function toJSON
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                RspSystemMsgAction.prototype.toJSON = function toJSON() {
                    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the default type url for RspSystemMsgAction
                 * @function getTypeUrl
                 * @memberof tencent.mobileim.structmsg.RspSystemMsgAction
                 * @static
                 * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns {string} The default type url
                 */
                RspSystemMsgAction.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                    if (typeUrlPrefix === undefined) {
                        typeUrlPrefix = "type.googleapis.com";
                    }
                    return typeUrlPrefix + "/tencent.mobileim.structmsg.RspSystemMsgAction";
                };

                return RspSystemMsgAction;
            })();

            return structmsg;
        })();

        return mobileim;
    })();

    return tencent;
})();

export { $root as default };
