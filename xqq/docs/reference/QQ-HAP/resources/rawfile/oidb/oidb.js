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
    
    $root.MetaData = (function() {
    
        /**
         * Properties of a MetaData.
         * @exports IMetaData
         * @interface IMetaData
         * @property {string|null} [key] MetaData key
         * @property {string|null} [value] MetaData value
         */
    
        /**
         * Constructs a new MetaData.
         * @exports MetaData
         * @classdesc Represents a MetaData.
         * @implements IMetaData
         * @constructor
         * @param {IMetaData=} [properties] Properties to set
         */
        function MetaData(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }
    
        /**
         * MetaData key.
         * @member {string} key
         * @memberof MetaData
         * @instance
         */
        MetaData.prototype.key = "";
    
        /**
         * MetaData value.
         * @member {string} value
         * @memberof MetaData
         * @instance
         */
        MetaData.prototype.value = "";
    
        /**
         * Creates a new MetaData instance using the specified properties.
         * @function create
         * @memberof MetaData
         * @static
         * @param {IMetaData=} [properties] Properties to set
         * @returns {MetaData} MetaData instance
         */
        MetaData.create = function create(properties) {
            return new MetaData(properties);
        };
    
        /**
         * Encodes the specified MetaData message. Does not implicitly {@link MetaData.verify|verify} messages.
         * @function encode
         * @memberof MetaData
         * @static
         * @param {IMetaData} message MetaData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MetaData.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.key != null && Object.hasOwnProperty.call(message, "key"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.key);
            if (message.value != null && Object.hasOwnProperty.call(message, "value"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.value);
            return writer;
        };
    
        /**
         * Encodes the specified MetaData message, length delimited. Does not implicitly {@link MetaData.verify|verify} messages.
         * @function encodeDelimited
         * @memberof MetaData
         * @static
         * @param {IMetaData} message MetaData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MetaData.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };
    
        /**
         * Decodes a MetaData message from the specified reader or buffer.
         * @function decode
         * @memberof MetaData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {MetaData} MetaData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MetaData.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.MetaData();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1: {
                        message.key = reader.string();
                        break;
                    }
                case 2: {
                        message.value = reader.string();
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
         * Decodes a MetaData message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof MetaData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {MetaData} MetaData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MetaData.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };
    
        /**
         * Verifies a MetaData message.
         * @function verify
         * @memberof MetaData
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MetaData.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.key != null && message.hasOwnProperty("key"))
                if (!$util.isString(message.key))
                    return "key: string expected";
            if (message.value != null && message.hasOwnProperty("value"))
                if (!$util.isString(message.value))
                    return "value: string expected";
            return null;
        };
    
        /**
         * Creates a MetaData message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof MetaData
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {MetaData} MetaData
         */
        MetaData.fromObject = function fromObject(object) {
            if (object instanceof $root.MetaData)
                return object;
            var message = new $root.MetaData();
            if (object.key != null)
                message.key = String(object.key);
            if (object.value != null)
                message.value = String(object.value);
            return message;
        };
    
        /**
         * Creates a plain object from a MetaData message. Also converts values to other types if specified.
         * @function toObject
         * @memberof MetaData
         * @static
         * @param {MetaData} message MetaData
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MetaData.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.key = "";
                object.value = "";
            }
            if (message.key != null && message.hasOwnProperty("key"))
                object.key = message.key;
            if (message.value != null && message.hasOwnProperty("value"))
                object.value = message.value;
            return object;
        };
    
        /**
         * Converts this MetaData to JSON.
         * @function toJSON
         * @memberof MetaData
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MetaData.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };
    
        /**
         * Gets the default type url for MetaData
         * @function getTypeUrl
         * @memberof MetaData
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        MetaData.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/MetaData";
        };
    
        return MetaData;
    })();
    
    $root.OIDBSSOPkg = (function() {
    
        /**
         * Properties of a OIDBSSOPkg.
         * @exports IOIDBSSOPkg
         * @interface IOIDBSSOPkg
         * @property {number|null} [uint32Command] OIDBSSOPkg uint32Command
         * @property {number|null} [uint32ServiceType] OIDBSSOPkg uint32ServiceType
         * @property {number|null} [uint32Result] OIDBSSOPkg uint32Result
         * @property {Uint8Array|null} [bytesBodybuffer] OIDBSSOPkg bytesBodybuffer
         * @property {string|null} [strErrorMsg] OIDBSSOPkg strErrorMsg
         * @property {string|null} [strClientVersion] OIDBSSOPkg strClientVersion
         * @property {Array.<IMetaData>|null} [trpcTransInfo] OIDBSSOPkg trpcTransInfo
         */
    
        /**
         * Constructs a new OIDBSSOPkg.
         * @exports OIDBSSOPkg
         * @classdesc Represents a OIDBSSOPkg.
         * @implements IOIDBSSOPkg
         * @constructor
         * @param {IOIDBSSOPkg=} [properties] Properties to set
         */
        function OIDBSSOPkg(properties) {
            this.trpcTransInfo = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }
    
        /**
         * OIDBSSOPkg uint32Command.
         * @member {number} uint32Command
         * @memberof OIDBSSOPkg
         * @instance
         */
        OIDBSSOPkg.prototype.uint32Command = 0;
    
        /**
         * OIDBSSOPkg uint32ServiceType.
         * @member {number} uint32ServiceType
         * @memberof OIDBSSOPkg
         * @instance
         */
        OIDBSSOPkg.prototype.uint32ServiceType = 0;
    
        /**
         * OIDBSSOPkg uint32Result.
         * @member {number} uint32Result
         * @memberof OIDBSSOPkg
         * @instance
         */
        OIDBSSOPkg.prototype.uint32Result = 0;
    
        /**
         * OIDBSSOPkg bytesBodybuffer.
         * @member {Uint8Array} bytesBodybuffer
         * @memberof OIDBSSOPkg
         * @instance
         */
        OIDBSSOPkg.prototype.bytesBodybuffer = $util.newBuffer([]);
    
        /**
         * OIDBSSOPkg strErrorMsg.
         * @member {string} strErrorMsg
         * @memberof OIDBSSOPkg
         * @instance
         */
        OIDBSSOPkg.prototype.strErrorMsg = "";
    
        /**
         * OIDBSSOPkg strClientVersion.
         * @member {string} strClientVersion
         * @memberof OIDBSSOPkg
         * @instance
         */
        OIDBSSOPkg.prototype.strClientVersion = "";
    
        /**
         * OIDBSSOPkg trpcTransInfo.
         * @member {Array.<IMetaData>} trpcTransInfo
         * @memberof OIDBSSOPkg
         * @instance
         */
        OIDBSSOPkg.prototype.trpcTransInfo = $util.emptyArray;
    
        /**
         * Creates a new OIDBSSOPkg instance using the specified properties.
         * @function create
         * @memberof OIDBSSOPkg
         * @static
         * @param {IOIDBSSOPkg=} [properties] Properties to set
         * @returns {OIDBSSOPkg} OIDBSSOPkg instance
         */
        OIDBSSOPkg.create = function create(properties) {
            return new OIDBSSOPkg(properties);
        };
    
        /**
         * Encodes the specified OIDBSSOPkg message. Does not implicitly {@link OIDBSSOPkg.verify|verify} messages.
         * @function encode
         * @memberof OIDBSSOPkg
         * @static
         * @param {IOIDBSSOPkg} message OIDBSSOPkg message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OIDBSSOPkg.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.uint32Command != null && Object.hasOwnProperty.call(message, "uint32Command"))
                writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.uint32Command);
            if (message.uint32ServiceType != null && Object.hasOwnProperty.call(message, "uint32ServiceType"))
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.uint32ServiceType);
            if (message.uint32Result != null && Object.hasOwnProperty.call(message, "uint32Result"))
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.uint32Result);
            if (message.bytesBodybuffer != null && Object.hasOwnProperty.call(message, "bytesBodybuffer"))
                writer.uint32(/* id 4, wireType 2 =*/34).bytes(message.bytesBodybuffer);
            if (message.strErrorMsg != null && Object.hasOwnProperty.call(message, "strErrorMsg"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.strErrorMsg);
            if (message.strClientVersion != null && Object.hasOwnProperty.call(message, "strClientVersion"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.strClientVersion);
            if (message.trpcTransInfo != null && message.trpcTransInfo.length)
                for (var i = 0; i < message.trpcTransInfo.length; ++i)
                    $root.MetaData.encode(message.trpcTransInfo[i], writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            return writer;
        };
    
        /**
         * Encodes the specified OIDBSSOPkg message, length delimited. Does not implicitly {@link OIDBSSOPkg.verify|verify} messages.
         * @function encodeDelimited
         * @memberof OIDBSSOPkg
         * @static
         * @param {IOIDBSSOPkg} message OIDBSSOPkg message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OIDBSSOPkg.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };
    
        /**
         * Decodes a OIDBSSOPkg message from the specified reader or buffer.
         * @function decode
         * @memberof OIDBSSOPkg
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {OIDBSSOPkg} OIDBSSOPkg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OIDBSSOPkg.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.OIDBSSOPkg();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1: {
                        message.uint32Command = reader.uint32();
                        break;
                    }
                case 2: {
                        message.uint32ServiceType = reader.uint32();
                        break;
                    }
                case 3: {
                        message.uint32Result = reader.uint32();
                        break;
                    }
                case 4: {
                        message.bytesBodybuffer = reader.bytes();
                        break;
                    }
                case 5: {
                        message.strErrorMsg = reader.string();
                        break;
                    }
                case 6: {
                        message.strClientVersion = reader.string();
                        break;
                    }
                case 11: {
                        if (!(message.trpcTransInfo && message.trpcTransInfo.length))
                            message.trpcTransInfo = [];
                        message.trpcTransInfo.push($root.MetaData.decode(reader, reader.uint32()));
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
         * Decodes a OIDBSSOPkg message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof OIDBSSOPkg
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {OIDBSSOPkg} OIDBSSOPkg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OIDBSSOPkg.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };
    
        /**
         * Verifies a OIDBSSOPkg message.
         * @function verify
         * @memberof OIDBSSOPkg
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OIDBSSOPkg.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.uint32Command != null && message.hasOwnProperty("uint32Command"))
                if (!$util.isInteger(message.uint32Command))
                    return "uint32Command: integer expected";
            if (message.uint32ServiceType != null && message.hasOwnProperty("uint32ServiceType"))
                if (!$util.isInteger(message.uint32ServiceType))
                    return "uint32ServiceType: integer expected";
            if (message.uint32Result != null && message.hasOwnProperty("uint32Result"))
                if (!$util.isInteger(message.uint32Result))
                    return "uint32Result: integer expected";
            if (message.bytesBodybuffer != null && message.hasOwnProperty("bytesBodybuffer"))
                if (!(message.bytesBodybuffer && typeof message.bytesBodybuffer.length === "number" || $util.isString(message.bytesBodybuffer)))
                    return "bytesBodybuffer: buffer expected";
            if (message.strErrorMsg != null && message.hasOwnProperty("strErrorMsg"))
                if (!$util.isString(message.strErrorMsg))
                    return "strErrorMsg: string expected";
            if (message.strClientVersion != null && message.hasOwnProperty("strClientVersion"))
                if (!$util.isString(message.strClientVersion))
                    return "strClientVersion: string expected";
            if (message.trpcTransInfo != null && message.hasOwnProperty("trpcTransInfo")) {
                if (!Array.isArray(message.trpcTransInfo))
                    return "trpcTransInfo: array expected";
                for (var i = 0; i < message.trpcTransInfo.length; ++i) {
                    var error = $root.MetaData.verify(message.trpcTransInfo[i]);
                    if (error)
                        return "trpcTransInfo." + error;
                }
            }
            return null;
        };
    
        /**
         * Creates a OIDBSSOPkg message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof OIDBSSOPkg
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {OIDBSSOPkg} OIDBSSOPkg
         */
        OIDBSSOPkg.fromObject = function fromObject(object) {
            if (object instanceof $root.OIDBSSOPkg)
                return object;
            var message = new $root.OIDBSSOPkg();
            if (object.uint32Command != null)
                message.uint32Command = object.uint32Command >>> 0;
            if (object.uint32ServiceType != null)
                message.uint32ServiceType = object.uint32ServiceType >>> 0;
            if (object.uint32Result != null)
                message.uint32Result = object.uint32Result >>> 0;
            if (object.bytesBodybuffer != null)
                if (typeof object.bytesBodybuffer === "string")
                    $util.base64.decode(object.bytesBodybuffer, message.bytesBodybuffer = $util.newBuffer($util.base64.length(object.bytesBodybuffer)), 0);
                else if (object.bytesBodybuffer.length >= 0)
                    message.bytesBodybuffer = object.bytesBodybuffer;
            if (object.strErrorMsg != null)
                message.strErrorMsg = String(object.strErrorMsg);
            if (object.strClientVersion != null)
                message.strClientVersion = String(object.strClientVersion);
            if (object.trpcTransInfo) {
                if (!Array.isArray(object.trpcTransInfo))
                    throw TypeError(".OIDBSSOPkg.trpcTransInfo: array expected");
                message.trpcTransInfo = [];
                for (var i = 0; i < object.trpcTransInfo.length; ++i) {
                    if (typeof object.trpcTransInfo[i] !== "object")
                        throw TypeError(".OIDBSSOPkg.trpcTransInfo: object expected");
                    message.trpcTransInfo[i] = $root.MetaData.fromObject(object.trpcTransInfo[i]);
                }
            }
            return message;
        };
    
        /**
         * Creates a plain object from a OIDBSSOPkg message. Also converts values to other types if specified.
         * @function toObject
         * @memberof OIDBSSOPkg
         * @static
         * @param {OIDBSSOPkg} message OIDBSSOPkg
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        OIDBSSOPkg.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.trpcTransInfo = [];
            if (options.defaults) {
                object.uint32Command = 0;
                object.uint32ServiceType = 0;
                object.uint32Result = 0;
                if (options.bytes === String)
                    object.bytesBodybuffer = "";
                else {
                    object.bytesBodybuffer = [];
                    if (options.bytes !== Array)
                        object.bytesBodybuffer = $util.newBuffer(object.bytesBodybuffer);
                }
                object.strErrorMsg = "";
                object.strClientVersion = "";
            }
            if (message.uint32Command != null && message.hasOwnProperty("uint32Command"))
                object.uint32Command = message.uint32Command;
            if (message.uint32ServiceType != null && message.hasOwnProperty("uint32ServiceType"))
                object.uint32ServiceType = message.uint32ServiceType;
            if (message.uint32Result != null && message.hasOwnProperty("uint32Result"))
                object.uint32Result = message.uint32Result;
            if (message.bytesBodybuffer != null && message.hasOwnProperty("bytesBodybuffer"))
                object.bytesBodybuffer = options.bytes === String ? $util.base64.encode(message.bytesBodybuffer, 0, message.bytesBodybuffer.length) : options.bytes === Array ? Array.prototype.slice.call(message.bytesBodybuffer) : message.bytesBodybuffer;
            if (message.strErrorMsg != null && message.hasOwnProperty("strErrorMsg"))
                object.strErrorMsg = message.strErrorMsg;
            if (message.strClientVersion != null && message.hasOwnProperty("strClientVersion"))
                object.strClientVersion = message.strClientVersion;
            if (message.trpcTransInfo && message.trpcTransInfo.length) {
                object.trpcTransInfo = [];
                for (var j = 0; j < message.trpcTransInfo.length; ++j)
                    object.trpcTransInfo[j] = $root.MetaData.toObject(message.trpcTransInfo[j], options);
            }
            return object;
        };
    
        /**
         * Converts this OIDBSSOPkg to JSON.
         * @function toJSON
         * @memberof OIDBSSOPkg
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        OIDBSSOPkg.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };
    
        /**
         * Gets the default type url for OIDBSSOPkg
         * @function getTypeUrl
         * @memberof OIDBSSOPkg
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        OIDBSSOPkg.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/OIDBSSOPkg";
        };
    
        return OIDBSSOPkg;
    })();

    return $root;
});
