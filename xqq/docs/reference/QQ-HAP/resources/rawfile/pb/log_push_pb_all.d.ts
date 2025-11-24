import * as $protobuf from "@ohos/protobufjs";
import Long = require("long");
/** Namespace trpc. */
export namespace trpc {

    /** Namespace qqlog. */
    namespace qqlog {

        /** Namespace qqlog_server. */
        namespace qqlog_server {

            /** Properties of a ClientDevice. */
            interface IClientDevice {

                /** ClientDevice appid */
                appid?: (string|null);

                /** ClientDevice clientUins */
                clientUins?: (string|null);

                /** ClientDevice netType */
                netType?: (string|null);

                /** ClientDevice version */
                version?: (string|null);

                /** ClientDevice qqVersion */
                qqVersion?: (string|null);
            }

            /** Represents a ClientDevice. */
            class ClientDevice implements IClientDevice {

                /**
                 * Constructs a new ClientDevice.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqlog.qqlog_server.IClientDevice);

                /** ClientDevice appid. */
                public appid: string;

                /** ClientDevice clientUins. */
                public clientUins: string;

                /** ClientDevice netType. */
                public netType: string;

                /** ClientDevice version. */
                public version: string;

                /** ClientDevice qqVersion. */
                public qqVersion: string;

                /**
                 * Creates a new ClientDevice instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ClientDevice instance
                 */
                public static create(properties?: trpc.qqlog.qqlog_server.IClientDevice): trpc.qqlog.qqlog_server.ClientDevice;

                /**
                 * Encodes the specified ClientDevice message. Does not implicitly {@link trpc.qqlog.qqlog_server.ClientDevice.verify|verify} messages.
                 * @param message ClientDevice message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqlog.qqlog_server.IClientDevice, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ClientDevice message, length delimited. Does not implicitly {@link trpc.qqlog.qqlog_server.ClientDevice.verify|verify} messages.
                 * @param message ClientDevice message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqlog.qqlog_server.IClientDevice, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ClientDevice message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ClientDevice
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqlog.qqlog_server.ClientDevice;

                /**
                 * Decodes a ClientDevice message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ClientDevice
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqlog.qqlog_server.ClientDevice;

                /**
                 * Verifies a ClientDevice message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ClientDevice message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ClientDevice
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqlog.qqlog_server.ClientDevice;

                /**
                 * Creates a plain object from a ClientDevice message. Also converts values to other types if specified.
                 * @param message ClientDevice
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqlog.qqlog_server.ClientDevice, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ClientDevice to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ClientDevice
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a LogFile. */
            interface ILogFile {

                /** LogFile logFileName */
                logFileName?: (string|null);

                /** LogFile logSize */
                logSize?: (number|null);

                /** LogFile zipLogSize */
                zipLogSize?: (number|null);

                /** LogFile logLineNum */
                logLineNum?: (number|null);

                /** LogFile fileUri */
                fileUri?: (string|null);

                /** LogFile publicKey */
                publicKey?: (string|null);
            }

            /** Represents a LogFile. */
            class LogFile implements ILogFile {

                /**
                 * Constructs a new LogFile.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqlog.qqlog_server.ILogFile);

                /** LogFile logFileName. */
                public logFileName: string;

                /** LogFile logSize. */
                public logSize: number;

                /** LogFile zipLogSize. */
                public zipLogSize: number;

                /** LogFile logLineNum. */
                public logLineNum: number;

                /** LogFile fileUri. */
                public fileUri: string;

                /** LogFile publicKey. */
                public publicKey: string;

                /**
                 * Creates a new LogFile instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns LogFile instance
                 */
                public static create(properties?: trpc.qqlog.qqlog_server.ILogFile): trpc.qqlog.qqlog_server.LogFile;

                /**
                 * Encodes the specified LogFile message. Does not implicitly {@link trpc.qqlog.qqlog_server.LogFile.verify|verify} messages.
                 * @param message LogFile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqlog.qqlog_server.ILogFile, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified LogFile message, length delimited. Does not implicitly {@link trpc.qqlog.qqlog_server.LogFile.verify|verify} messages.
                 * @param message LogFile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqlog.qqlog_server.ILogFile, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a LogFile message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns LogFile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqlog.qqlog_server.LogFile;

                /**
                 * Decodes a LogFile message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns LogFile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqlog.qqlog_server.LogFile;

                /**
                 * Verifies a LogFile message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a LogFile message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns LogFile
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqlog.qqlog_server.LogFile;

                /**
                 * Creates a plain object from a LogFile message. Also converts values to other types if specified.
                 * @param message LogFile
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqlog.qqlog_server.LogFile, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this LogFile to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for LogFile
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Process. */
            interface IProcess {

                /** Process status */
                status?: (trpc.qqlog.qqlog_server.Process.Status|null);

                /** Process statusInfo */
                statusInfo?: (string|null);

                /** Process uploadProgress */
                uploadProgress?: (number|null);
            }

            /** Represents a Process. */
            class Process implements IProcess {

                /**
                 * Constructs a new Process.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqlog.qqlog_server.IProcess);

                /** Process status. */
                public status: trpc.qqlog.qqlog_server.Process.Status;

                /** Process statusInfo. */
                public statusInfo: string;

                /** Process uploadProgress. */
                public uploadProgress: number;

                /**
                 * Creates a new Process instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Process instance
                 */
                public static create(properties?: trpc.qqlog.qqlog_server.IProcess): trpc.qqlog.qqlog_server.Process;

                /**
                 * Encodes the specified Process message. Does not implicitly {@link trpc.qqlog.qqlog_server.Process.verify|verify} messages.
                 * @param message Process message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqlog.qqlog_server.IProcess, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Process message, length delimited. Does not implicitly {@link trpc.qqlog.qqlog_server.Process.verify|verify} messages.
                 * @param message Process message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqlog.qqlog_server.IProcess, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Process message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Process
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqlog.qqlog_server.Process;

                /**
                 * Decodes a Process message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Process
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqlog.qqlog_server.Process;

                /**
                 * Verifies a Process message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Process message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Process
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqlog.qqlog_server.Process;

                /**
                 * Creates a plain object from a Process message. Also converts values to other types if specified.
                 * @param message Process
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqlog.qqlog_server.Process, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Process to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Process
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace Process {

                /** Status enum. */
                enum Status {
                    status_undefined = 0,
                    status_get_push_cmd = 1,
                    status_err_exist_same_task = 2,
                    status_check_log = 3,
                    status_err_check_log = 4,
                    status_compress_log = 5,
                    status_err_compress_log = 6,
                    status_upload_log = 7,
                    status_err_upload_log = 8,
                    status_success = 9
                }
            }

            /** Properties of a SsoReportReq. */
            interface ISsoReportReq {

                /** SsoReportReq seq */
                seq?: (number|null);

                /** SsoReportReq subSeq */
                subSeq?: (number|null);

                /** SsoReportReq uin */
                uin?: (number|Long|null);

                /** SsoReportReq reportType */
                reportType?: (number|null);

                /** SsoReportReq imei */
                imei?: (string|null);

                /** SsoReportReq os */
                os?: (string|null);

                /** SsoReportReq model */
                model?: (string|null);

                /** SsoReportReq clientDevice */
                clientDevice: trpc.qqlog.qqlog_server.IClientDevice;

                /** SsoReportReq logFile */
                logFile: trpc.qqlog.qqlog_server.ILogFile;

                /** SsoReportReq process */
                process: trpc.qqlog.qqlog_server.IProcess;
            }

            /** Represents a SsoReportReq. */
            class SsoReportReq implements ISsoReportReq {

                /**
                 * Constructs a new SsoReportReq.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqlog.qqlog_server.ISsoReportReq);

                /** SsoReportReq seq. */
                public seq: number;

                /** SsoReportReq subSeq. */
                public subSeq: number;

                /** SsoReportReq uin. */
                public uin: (number|Long);

                /** SsoReportReq reportType. */
                public reportType: number;

                /** SsoReportReq imei. */
                public imei: string;

                /** SsoReportReq os. */
                public os: string;

                /** SsoReportReq model. */
                public model: string;

                /** SsoReportReq clientDevice. */
                public clientDevice: trpc.qqlog.qqlog_server.IClientDevice;

                /** SsoReportReq logFile. */
                public logFile: trpc.qqlog.qqlog_server.ILogFile;

                /** SsoReportReq process. */
                public process: trpc.qqlog.qqlog_server.IProcess;

                /**
                 * Creates a new SsoReportReq instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SsoReportReq instance
                 */
                public static create(properties?: trpc.qqlog.qqlog_server.ISsoReportReq): trpc.qqlog.qqlog_server.SsoReportReq;

                /**
                 * Encodes the specified SsoReportReq message. Does not implicitly {@link trpc.qqlog.qqlog_server.SsoReportReq.verify|verify} messages.
                 * @param message SsoReportReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqlog.qqlog_server.ISsoReportReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SsoReportReq message, length delimited. Does not implicitly {@link trpc.qqlog.qqlog_server.SsoReportReq.verify|verify} messages.
                 * @param message SsoReportReq message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqlog.qqlog_server.ISsoReportReq, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SsoReportReq message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SsoReportReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqlog.qqlog_server.SsoReportReq;

                /**
                 * Decodes a SsoReportReq message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SsoReportReq
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqlog.qqlog_server.SsoReportReq;

                /**
                 * Verifies a SsoReportReq message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SsoReportReq message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SsoReportReq
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqlog.qqlog_server.SsoReportReq;

                /**
                 * Creates a plain object from a SsoReportReq message. Also converts values to other types if specified.
                 * @param message SsoReportReq
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqlog.qqlog_server.SsoReportReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SsoReportReq to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SsoReportReq
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace SsoReportReq {

                /** ReportType enum. */
                enum ReportType {
                    report_type_undefined = 0,
                    report_type_passive_report_device = 1,
                    report_type_passive_report_process = 2,
                    report_type_active_report_device = 3,
                    report_type_active_report_process = 4,
                    report_type_upload_file_process = 5
                }
            }

            /** Properties of a SsoReportRsp. */
            interface ISsoReportRsp {

                /** SsoReportRsp seq */
                seq?: (number|null);
            }

            /** Represents a SsoReportRsp. */
            class SsoReportRsp implements ISsoReportRsp {

                /**
                 * Constructs a new SsoReportRsp.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.qqlog.qqlog_server.ISsoReportRsp);

                /** SsoReportRsp seq. */
                public seq: number;

                /**
                 * Creates a new SsoReportRsp instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SsoReportRsp instance
                 */
                public static create(properties?: trpc.qqlog.qqlog_server.ISsoReportRsp): trpc.qqlog.qqlog_server.SsoReportRsp;

                /**
                 * Encodes the specified SsoReportRsp message. Does not implicitly {@link trpc.qqlog.qqlog_server.SsoReportRsp.verify|verify} messages.
                 * @param message SsoReportRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.qqlog.qqlog_server.ISsoReportRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SsoReportRsp message, length delimited. Does not implicitly {@link trpc.qqlog.qqlog_server.SsoReportRsp.verify|verify} messages.
                 * @param message SsoReportRsp message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.qqlog.qqlog_server.ISsoReportRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SsoReportRsp message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SsoReportRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.qqlog.qqlog_server.SsoReportRsp;

                /**
                 * Decodes a SsoReportRsp message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SsoReportRsp
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.qqlog.qqlog_server.SsoReportRsp;

                /**
                 * Verifies a SsoReportRsp message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SsoReportRsp message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SsoReportRsp
                 */
                public static fromObject(object: { [k: string]: any }): trpc.qqlog.qqlog_server.SsoReportRsp;

                /**
                 * Creates a plain object from a SsoReportRsp message. Also converts values to other types if specified.
                 * @param message SsoReportRsp
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.qqlog.qqlog_server.SsoReportRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SsoReportRsp to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SsoReportRsp
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }
    }

    /** Namespace msg. */
    namespace msg {

        /** Namespace common. */
        namespace common {

            /** Properties of a Group. */
            interface IGroup {

                /** Group groupCode */
                groupCode?: (number|Long|null);

                /** Group groupType */
                groupType?: (number|null);

                /** Group groupInfoSeq */
                groupInfoSeq?: (number|Long|null);

                /** Group groupCard */
                groupCard?: (Uint8Array|null);

                /** Group groupCardType */
                groupCardType?: (number|null);

                /** Group groupLevel */
                groupLevel?: (number|null);

                /** Group groupName */
                groupName?: (Uint8Array|null);

                /** Group extGroupKeyInfo */
                extGroupKeyInfo?: (Uint8Array|null);

                /** Group msgFlag */
                msgFlag?: (number|null);
            }

            /** Represents a Group. */
            class Group implements IGroup {

                /**
                 * Constructs a new Group.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.msg.common.IGroup);

                /** Group groupCode. */
                public groupCode: (number|Long);

                /** Group groupType. */
                public groupType: number;

                /** Group groupInfoSeq. */
                public groupInfoSeq: (number|Long);

                /** Group groupCard. */
                public groupCard: Uint8Array;

                /** Group groupCardType. */
                public groupCardType: number;

                /** Group groupLevel. */
                public groupLevel: number;

                /** Group groupName. */
                public groupName: Uint8Array;

                /** Group extGroupKeyInfo. */
                public extGroupKeyInfo: Uint8Array;

                /** Group msgFlag. */
                public msgFlag: number;

                /**
                 * Creates a new Group instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Group instance
                 */
                public static create(properties?: trpc.msg.common.IGroup): trpc.msg.common.Group;

                /**
                 * Encodes the specified Group message. Does not implicitly {@link trpc.msg.common.Group.verify|verify} messages.
                 * @param message Group message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.msg.common.IGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Group message, length delimited. Does not implicitly {@link trpc.msg.common.Group.verify|verify} messages.
                 * @param message Group message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.msg.common.IGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Group message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Group
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.msg.common.Group;

                /**
                 * Decodes a Group message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Group
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.msg.common.Group;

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
                public static fromObject(object: { [k: string]: any }): trpc.msg.common.Group;

                /**
                 * Creates a plain object from a Group message. Also converts values to other types if specified.
                 * @param message Group
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.msg.common.Group, options?: $protobuf.IConversionOptions): { [k: string]: any };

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

            /** Properties of a C2c. */
            interface IC2c {
            }

            /** Represents a C2c. */
            class C2c implements IC2c {

                /**
                 * Constructs a new C2c.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.msg.common.IC2c);

                /**
                 * Creates a new C2c instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns C2c instance
                 */
                public static create(properties?: trpc.msg.common.IC2c): trpc.msg.common.C2c;

                /**
                 * Encodes the specified C2c message. Does not implicitly {@link trpc.msg.common.C2c.verify|verify} messages.
                 * @param message C2c message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.msg.common.IC2c, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified C2c message, length delimited. Does not implicitly {@link trpc.msg.common.C2c.verify|verify} messages.
                 * @param message C2c message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.msg.common.IC2c, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a C2c message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns C2c
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.msg.common.C2c;

                /**
                 * Decodes a C2c message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns C2c
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.msg.common.C2c;

                /**
                 * Verifies a C2c message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a C2c message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns C2c
                 */
                public static fromObject(object: { [k: string]: any }): trpc.msg.common.C2c;

                /**
                 * Creates a plain object from a C2c message. Also converts values to other types if specified.
                 * @param message C2c
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.msg.common.C2c, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this C2c to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for C2c
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RoutingHead. */
            interface IRoutingHead {

                /** RoutingHead fromUin */
                fromUin?: (number|Long|null);

                /** RoutingHead fromUid */
                fromUid?: (Uint8Array|null);

                /** RoutingHead fromAppid */
                fromAppid?: (number|null);

                /** RoutingHead fromInstid */
                fromInstid?: (number|null);

                /** RoutingHead toUin */
                toUin?: (number|Long|null);

                /** RoutingHead toUid */
                toUid?: (Uint8Array|null);

                /** RoutingHead c2c */
                c2c?: (trpc.msg.common.IC2c|null);

                /** RoutingHead group */
                group?: (trpc.msg.common.IGroup|null);
            }

            /** Represents a RoutingHead. */
            class RoutingHead implements IRoutingHead {

                /**
                 * Constructs a new RoutingHead.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.msg.common.IRoutingHead);

                /** RoutingHead fromUin. */
                public fromUin: (number|Long);

                /** RoutingHead fromUid. */
                public fromUid: Uint8Array;

                /** RoutingHead fromAppid. */
                public fromAppid: number;

                /** RoutingHead fromInstid. */
                public fromInstid: number;

                /** RoutingHead toUin. */
                public toUin: (number|Long);

                /** RoutingHead toUid. */
                public toUid: Uint8Array;

                /** RoutingHead c2c. */
                public c2c?: (trpc.msg.common.IC2c|null);

                /** RoutingHead group. */
                public group?: (trpc.msg.common.IGroup|null);

                /**
                 * Creates a new RoutingHead instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RoutingHead instance
                 */
                public static create(properties?: trpc.msg.common.IRoutingHead): trpc.msg.common.RoutingHead;

                /**
                 * Encodes the specified RoutingHead message. Does not implicitly {@link trpc.msg.common.RoutingHead.verify|verify} messages.
                 * @param message RoutingHead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.msg.common.IRoutingHead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RoutingHead message, length delimited. Does not implicitly {@link trpc.msg.common.RoutingHead.verify|verify} messages.
                 * @param message RoutingHead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.msg.common.IRoutingHead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RoutingHead message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RoutingHead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.msg.common.RoutingHead;

                /**
                 * Decodes a RoutingHead message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RoutingHead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.msg.common.RoutingHead;

                /**
                 * Verifies a RoutingHead message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RoutingHead message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RoutingHead
                 */
                public static fromObject(object: { [k: string]: any }): trpc.msg.common.RoutingHead;

                /**
                 * Creates a plain object from a RoutingHead message. Also converts values to other types if specified.
                 * @param message RoutingHead
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.msg.common.RoutingHead, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RoutingHead to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RoutingHead
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ContentHead. */
            interface IContentHead {

                /** ContentHead msgType */
                msgType?: (number|Long|null);

                /** ContentHead subType */
                subType?: (number|Long|null);

                /** ContentHead c2cCmd */
                c2cCmd?: (number|null);

                /** ContentHead random */
                random?: (number|Long|null);

                /** ContentHead msgSeq */
                msgSeq?: (number|Long|null);

                /** ContentHead msgTime */
                msgTime?: (number|Long|null);

                /** ContentHead pkgNum */
                pkgNum?: (number|null);

                /** ContentHead pkgIndex */
                pkgIndex?: (number|null);

                /** ContentHead divSeq */
                divSeq?: (number|null);

                /** ContentHead autoReply */
                autoReply?: (number|null);

                /** ContentHead ntMsgSeq */
                ntMsgSeq?: (number|Long|null);

                /** ContentHead msgUid */
                msgUid?: (number|Long|null);
            }

            /** Represents a ContentHead. */
            class ContentHead implements IContentHead {

                /**
                 * Constructs a new ContentHead.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.msg.common.IContentHead);

                /** ContentHead msgType. */
                public msgType: (number|Long);

                /** ContentHead subType. */
                public subType: (number|Long);

                /** ContentHead c2cCmd. */
                public c2cCmd: number;

                /** ContentHead random. */
                public random: (number|Long);

                /** ContentHead msgSeq. */
                public msgSeq: (number|Long);

                /** ContentHead msgTime. */
                public msgTime: (number|Long);

                /** ContentHead pkgNum. */
                public pkgNum: number;

                /** ContentHead pkgIndex. */
                public pkgIndex: number;

                /** ContentHead divSeq. */
                public divSeq: number;

                /** ContentHead autoReply. */
                public autoReply: number;

                /** ContentHead ntMsgSeq. */
                public ntMsgSeq: (number|Long);

                /** ContentHead msgUid. */
                public msgUid: (number|Long);

                /**
                 * Creates a new ContentHead instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ContentHead instance
                 */
                public static create(properties?: trpc.msg.common.IContentHead): trpc.msg.common.ContentHead;

                /**
                 * Encodes the specified ContentHead message. Does not implicitly {@link trpc.msg.common.ContentHead.verify|verify} messages.
                 * @param message ContentHead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.msg.common.IContentHead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ContentHead message, length delimited. Does not implicitly {@link trpc.msg.common.ContentHead.verify|verify} messages.
                 * @param message ContentHead message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.msg.common.IContentHead, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ContentHead message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ContentHead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.msg.common.ContentHead;

                /**
                 * Decodes a ContentHead message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ContentHead
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.msg.common.ContentHead;

                /**
                 * Verifies a ContentHead message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ContentHead message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ContentHead
                 */
                public static fromObject(object: { [k: string]: any }): trpc.msg.common.ContentHead;

                /**
                 * Creates a plain object from a ContentHead message. Also converts values to other types if specified.
                 * @param message ContentHead
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.msg.common.ContentHead, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ContentHead to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ContentHead
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Msg. */
            interface IMsg {

                /** Msg routingHead */
                routingHead?: (trpc.msg.common.IRoutingHead|null);

                /** Msg contentHead */
                contentHead?: (trpc.msg.common.IContentHead|null);

                /** Msg body */
                body?: (tencent.im.msg.IMsgBody|null);
            }

            /** Represents a Msg. */
            class Msg implements IMsg {

                /**
                 * Constructs a new Msg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: trpc.msg.common.IMsg);

                /** Msg routingHead. */
                public routingHead?: (trpc.msg.common.IRoutingHead|null);

                /** Msg contentHead. */
                public contentHead?: (trpc.msg.common.IContentHead|null);

                /** Msg body. */
                public body?: (tencent.im.msg.IMsgBody|null);

                /**
                 * Creates a new Msg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Msg instance
                 */
                public static create(properties?: trpc.msg.common.IMsg): trpc.msg.common.Msg;

                /**
                 * Encodes the specified Msg message. Does not implicitly {@link trpc.msg.common.Msg.verify|verify} messages.
                 * @param message Msg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: trpc.msg.common.IMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Msg message, length delimited. Does not implicitly {@link trpc.msg.common.Msg.verify|verify} messages.
                 * @param message Msg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: trpc.msg.common.IMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Msg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Msg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): trpc.msg.common.Msg;

                /**
                 * Decodes a Msg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Msg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): trpc.msg.common.Msg;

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
                public static fromObject(object: { [k: string]: any }): trpc.msg.common.Msg;

                /**
                 * Creates a plain object from a Msg message. Also converts values to other types if specified.
                 * @param message Msg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: trpc.msg.common.Msg, options?: $protobuf.IConversionOptions): { [k: string]: any };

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
        }
    }
}

/** Namespace com. */
export namespace com {

    /** Namespace tencent. */
    namespace tencent {

        /** Namespace mobileqq. */
        namespace mobileqq {

            /** Namespace highway. */
            namespace highway {

                /** Properties of a PicInfo. */
                interface IPicInfo {

                    /** PicInfo uint32Idx */
                    uint32Idx?: (number|null);

                    /** PicInfo uint32Size */
                    uint32Size?: (number|null);

                    /** PicInfo bytesBinMd5 */
                    bytesBinMd5?: (Uint8Array|null);

                    /** PicInfo uint32Type */
                    uint32Type?: (number|null);
                }

                /** Represents a PicInfo. */
                class PicInfo implements IPicInfo {

                    /**
                     * Constructs a new PicInfo.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IPicInfo);

                    /** PicInfo uint32Idx. */
                    public uint32Idx: number;

                    /** PicInfo uint32Size. */
                    public uint32Size: number;

                    /** PicInfo bytesBinMd5. */
                    public bytesBinMd5: Uint8Array;

                    /** PicInfo uint32Type. */
                    public uint32Type: number;

                    /**
                     * Creates a new PicInfo instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns PicInfo instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IPicInfo): com.tencent.mobileqq.highway.PicInfo;

                    /**
                     * Encodes the specified PicInfo message. Does not implicitly {@link com.tencent.mobileqq.highway.PicInfo.verify|verify} messages.
                     * @param message PicInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IPicInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified PicInfo message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.PicInfo.verify|verify} messages.
                     * @param message PicInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IPicInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a PicInfo message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns PicInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.PicInfo;

                    /**
                     * Decodes a PicInfo message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns PicInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.PicInfo;

                    /**
                     * Verifies a PicInfo message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a PicInfo message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns PicInfo
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.PicInfo;

                    /**
                     * Creates a plain object from a PicInfo message. Also converts values to other types if specified.
                     * @param message PicInfo
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.PicInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this PicInfo to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for PicInfo
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a VideoInfo. */
                interface IVideoInfo {

                    /** VideoInfo uint32Idx */
                    uint32Idx?: (number|null);

                    /** VideoInfo uint32Size */
                    uint32Size?: (number|null);

                    /** VideoInfo bytesBinMd5 */
                    bytesBinMd5?: (Uint8Array|null);

                    /** VideoInfo uint32Format */
                    uint32Format?: (number|null);

                    /** VideoInfo uint32ResLen */
                    uint32ResLen?: (number|null);

                    /** VideoInfo uint32ResWidth */
                    uint32ResWidth?: (number|null);

                    /** VideoInfo uint32Time */
                    uint32Time?: (number|null);

                    /** VideoInfo uint64Starttime */
                    uint64Starttime?: (number|Long|null);

                    /** VideoInfo uint32IsAudio */
                    uint32IsAudio?: (number|null);
                }

                /** Represents a VideoInfo. */
                class VideoInfo implements IVideoInfo {

                    /**
                     * Constructs a new VideoInfo.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IVideoInfo);

                    /** VideoInfo uint32Idx. */
                    public uint32Idx: number;

                    /** VideoInfo uint32Size. */
                    public uint32Size: number;

                    /** VideoInfo bytesBinMd5. */
                    public bytesBinMd5: Uint8Array;

                    /** VideoInfo uint32Format. */
                    public uint32Format: number;

                    /** VideoInfo uint32ResLen. */
                    public uint32ResLen: number;

                    /** VideoInfo uint32ResWidth. */
                    public uint32ResWidth: number;

                    /** VideoInfo uint32Time. */
                    public uint32Time: number;

                    /** VideoInfo uint64Starttime. */
                    public uint64Starttime: (number|Long);

                    /** VideoInfo uint32IsAudio. */
                    public uint32IsAudio: number;

                    /**
                     * Creates a new VideoInfo instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns VideoInfo instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IVideoInfo): com.tencent.mobileqq.highway.VideoInfo;

                    /**
                     * Encodes the specified VideoInfo message. Does not implicitly {@link com.tencent.mobileqq.highway.VideoInfo.verify|verify} messages.
                     * @param message VideoInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IVideoInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified VideoInfo message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.VideoInfo.verify|verify} messages.
                     * @param message VideoInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IVideoInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a VideoInfo message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns VideoInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.VideoInfo;

                    /**
                     * Decodes a VideoInfo message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns VideoInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.VideoInfo;

                    /**
                     * Verifies a VideoInfo message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a VideoInfo message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns VideoInfo
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.VideoInfo;

                    /**
                     * Creates a plain object from a VideoInfo message. Also converts values to other types if specified.
                     * @param message VideoInfo
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.VideoInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this VideoInfo to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for VideoInfo
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a ShortVideoSureReqInfo. */
                interface IShortVideoSureReqInfo {

                    /** ShortVideoSureReqInfo uint64Fromuin */
                    uint64Fromuin?: (number|Long|null);

                    /** ShortVideoSureReqInfo uint32ChatType */
                    uint32ChatType?: (number|null);

                    /** ShortVideoSureReqInfo uint64Touin */
                    uint64Touin?: (number|Long|null);

                    /** ShortVideoSureReqInfo uint64GroupCode */
                    uint64GroupCode?: (number|Long|null);

                    /** ShortVideoSureReqInfo uint32ClientType */
                    uint32ClientType?: (number|null);

                    /** ShortVideoSureReqInfo msgThumbinfo */
                    msgThumbinfo?: (com.tencent.mobileqq.highway.IPicInfo|null);

                    /** ShortVideoSureReqInfo rptMsgMergeVideoinfo */
                    rptMsgMergeVideoinfo?: (com.tencent.mobileqq.highway.IVideoInfo[]|null);

                    /** ShortVideoSureReqInfo rptMsgDropVideoinfo */
                    rptMsgDropVideoinfo?: (com.tencent.mobileqq.highway.IVideoInfo[]|null);

                    /** ShortVideoSureReqInfo uint32BusinessType */
                    uint32BusinessType?: (number|null);

                    /** ShortVideoSureReqInfo uint32SubBusinessType */
                    uint32SubBusinessType?: (number|null);
                }

                /** Represents a ShortVideoSureReqInfo. */
                class ShortVideoSureReqInfo implements IShortVideoSureReqInfo {

                    /**
                     * Constructs a new ShortVideoSureReqInfo.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IShortVideoSureReqInfo);

                    /** ShortVideoSureReqInfo uint64Fromuin. */
                    public uint64Fromuin: (number|Long);

                    /** ShortVideoSureReqInfo uint32ChatType. */
                    public uint32ChatType: number;

                    /** ShortVideoSureReqInfo uint64Touin. */
                    public uint64Touin: (number|Long);

                    /** ShortVideoSureReqInfo uint64GroupCode. */
                    public uint64GroupCode: (number|Long);

                    /** ShortVideoSureReqInfo uint32ClientType. */
                    public uint32ClientType: number;

                    /** ShortVideoSureReqInfo msgThumbinfo. */
                    public msgThumbinfo?: (com.tencent.mobileqq.highway.IPicInfo|null);

                    /** ShortVideoSureReqInfo rptMsgMergeVideoinfo. */
                    public rptMsgMergeVideoinfo: com.tencent.mobileqq.highway.IVideoInfo[];

                    /** ShortVideoSureReqInfo rptMsgDropVideoinfo. */
                    public rptMsgDropVideoinfo: com.tencent.mobileqq.highway.IVideoInfo[];

                    /** ShortVideoSureReqInfo uint32BusinessType. */
                    public uint32BusinessType: number;

                    /** ShortVideoSureReqInfo uint32SubBusinessType. */
                    public uint32SubBusinessType: number;

                    /**
                     * Creates a new ShortVideoSureReqInfo instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns ShortVideoSureReqInfo instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IShortVideoSureReqInfo): com.tencent.mobileqq.highway.ShortVideoSureReqInfo;

                    /**
                     * Encodes the specified ShortVideoSureReqInfo message. Does not implicitly {@link com.tencent.mobileqq.highway.ShortVideoSureReqInfo.verify|verify} messages.
                     * @param message ShortVideoSureReqInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IShortVideoSureReqInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified ShortVideoSureReqInfo message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.ShortVideoSureReqInfo.verify|verify} messages.
                     * @param message ShortVideoSureReqInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IShortVideoSureReqInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a ShortVideoSureReqInfo message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns ShortVideoSureReqInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.ShortVideoSureReqInfo;

                    /**
                     * Decodes a ShortVideoSureReqInfo message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns ShortVideoSureReqInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.ShortVideoSureReqInfo;

                    /**
                     * Verifies a ShortVideoSureReqInfo message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a ShortVideoSureReqInfo message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns ShortVideoSureReqInfo
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.ShortVideoSureReqInfo;

                    /**
                     * Creates a plain object from a ShortVideoSureReqInfo message. Also converts values to other types if specified.
                     * @param message ShortVideoSureReqInfo
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.ShortVideoSureReqInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this ShortVideoSureReqInfo to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for ShortVideoSureReqInfo
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a ShortVideoSureRspInfo. */
                interface IShortVideoSureRspInfo {

                    /** ShortVideoSureRspInfo bytesFileid */
                    bytesFileid?: (Uint8Array|null);

                    /** ShortVideoSureRspInfo bytesUkey */
                    bytesUkey?: (Uint8Array|null);

                    /** ShortVideoSureRspInfo msgVideoinfo */
                    msgVideoinfo?: (com.tencent.mobileqq.highway.IVideoInfo|null);

                    /** ShortVideoSureRspInfo uint32MergeCost */
                    uint32MergeCost?: (number|null);
                }

                /** Represents a ShortVideoSureRspInfo. */
                class ShortVideoSureRspInfo implements IShortVideoSureRspInfo {

                    /**
                     * Constructs a new ShortVideoSureRspInfo.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IShortVideoSureRspInfo);

                    /** ShortVideoSureRspInfo bytesFileid. */
                    public bytesFileid: Uint8Array;

                    /** ShortVideoSureRspInfo bytesUkey. */
                    public bytesUkey: Uint8Array;

                    /** ShortVideoSureRspInfo msgVideoinfo. */
                    public msgVideoinfo?: (com.tencent.mobileqq.highway.IVideoInfo|null);

                    /** ShortVideoSureRspInfo uint32MergeCost. */
                    public uint32MergeCost: number;

                    /**
                     * Creates a new ShortVideoSureRspInfo instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns ShortVideoSureRspInfo instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IShortVideoSureRspInfo): com.tencent.mobileqq.highway.ShortVideoSureRspInfo;

                    /**
                     * Encodes the specified ShortVideoSureRspInfo message. Does not implicitly {@link com.tencent.mobileqq.highway.ShortVideoSureRspInfo.verify|verify} messages.
                     * @param message ShortVideoSureRspInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IShortVideoSureRspInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified ShortVideoSureRspInfo message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.ShortVideoSureRspInfo.verify|verify} messages.
                     * @param message ShortVideoSureRspInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IShortVideoSureRspInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a ShortVideoSureRspInfo message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns ShortVideoSureRspInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.ShortVideoSureRspInfo;

                    /**
                     * Decodes a ShortVideoSureRspInfo message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns ShortVideoSureRspInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.ShortVideoSureRspInfo;

                    /**
                     * Verifies a ShortVideoSureRspInfo message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a ShortVideoSureRspInfo message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns ShortVideoSureRspInfo
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.ShortVideoSureRspInfo;

                    /**
                     * Creates a plain object from a ShortVideoSureRspInfo message. Also converts values to other types if specified.
                     * @param message ShortVideoSureRspInfo
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.ShortVideoSureRspInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this ShortVideoSureRspInfo to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for ShortVideoSureRspInfo
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a ShortVideoReqExtInfo. */
                interface IShortVideoReqExtInfo {

                    /** ShortVideoReqExtInfo uint32Cmd */
                    uint32Cmd?: (number|null);

                    /** ShortVideoReqExtInfo uint64SessionId */
                    uint64SessionId?: (number|Long|null);

                    /** ShortVideoReqExtInfo msgThumbinfo */
                    msgThumbinfo?: (com.tencent.mobileqq.highway.IPicInfo|null);

                    /** ShortVideoReqExtInfo msgVideoinfo */
                    msgVideoinfo?: (com.tencent.mobileqq.highway.IVideoInfo|null);

                    /** ShortVideoReqExtInfo msgShortvideoSureReq */
                    msgShortvideoSureReq?: (com.tencent.mobileqq.highway.IShortVideoSureReqInfo|null);

                    /** ShortVideoReqExtInfo boolIsMergeCmdBeforeData */
                    boolIsMergeCmdBeforeData?: (boolean|null);
                }

                /** Represents a ShortVideoReqExtInfo. */
                class ShortVideoReqExtInfo implements IShortVideoReqExtInfo {

                    /**
                     * Constructs a new ShortVideoReqExtInfo.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IShortVideoReqExtInfo);

                    /** ShortVideoReqExtInfo uint32Cmd. */
                    public uint32Cmd: number;

                    /** ShortVideoReqExtInfo uint64SessionId. */
                    public uint64SessionId: (number|Long);

                    /** ShortVideoReqExtInfo msgThumbinfo. */
                    public msgThumbinfo?: (com.tencent.mobileqq.highway.IPicInfo|null);

                    /** ShortVideoReqExtInfo msgVideoinfo. */
                    public msgVideoinfo?: (com.tencent.mobileqq.highway.IVideoInfo|null);

                    /** ShortVideoReqExtInfo msgShortvideoSureReq. */
                    public msgShortvideoSureReq?: (com.tencent.mobileqq.highway.IShortVideoSureReqInfo|null);

                    /** ShortVideoReqExtInfo boolIsMergeCmdBeforeData. */
                    public boolIsMergeCmdBeforeData: boolean;

                    /**
                     * Creates a new ShortVideoReqExtInfo instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns ShortVideoReqExtInfo instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IShortVideoReqExtInfo): com.tencent.mobileqq.highway.ShortVideoReqExtInfo;

                    /**
                     * Encodes the specified ShortVideoReqExtInfo message. Does not implicitly {@link com.tencent.mobileqq.highway.ShortVideoReqExtInfo.verify|verify} messages.
                     * @param message ShortVideoReqExtInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IShortVideoReqExtInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified ShortVideoReqExtInfo message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.ShortVideoReqExtInfo.verify|verify} messages.
                     * @param message ShortVideoReqExtInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IShortVideoReqExtInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a ShortVideoReqExtInfo message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns ShortVideoReqExtInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.ShortVideoReqExtInfo;

                    /**
                     * Decodes a ShortVideoReqExtInfo message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns ShortVideoReqExtInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.ShortVideoReqExtInfo;

                    /**
                     * Verifies a ShortVideoReqExtInfo message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a ShortVideoReqExtInfo message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns ShortVideoReqExtInfo
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.ShortVideoReqExtInfo;

                    /**
                     * Creates a plain object from a ShortVideoReqExtInfo message. Also converts values to other types if specified.
                     * @param message ShortVideoReqExtInfo
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.ShortVideoReqExtInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this ShortVideoReqExtInfo to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for ShortVideoReqExtInfo
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a ShortVideoRspExtInfo. */
                interface IShortVideoRspExtInfo {

                    /** ShortVideoRspExtInfo uint32Cmd */
                    uint32Cmd?: (number|null);

                    /** ShortVideoRspExtInfo uint64SessionId */
                    uint64SessionId?: (number|Long|null);

                    /** ShortVideoRspExtInfo int32Retcode */
                    int32Retcode?: (number|null);

                    /** ShortVideoRspExtInfo bytesErrinfo */
                    bytesErrinfo?: (Uint8Array|null);

                    /** ShortVideoRspExtInfo msgThumbinfo */
                    msgThumbinfo?: (com.tencent.mobileqq.highway.IPicInfo|null);

                    /** ShortVideoRspExtInfo msgVideoinfo */
                    msgVideoinfo?: (com.tencent.mobileqq.highway.IVideoInfo|null);

                    /** ShortVideoRspExtInfo msgShortvideoSureRsp */
                    msgShortvideoSureRsp?: (com.tencent.mobileqq.highway.IShortVideoSureRspInfo|null);

                    /** ShortVideoRspExtInfo uint32RetryFlag */
                    uint32RetryFlag?: (number|null);
                }

                /** Represents a ShortVideoRspExtInfo. */
                class ShortVideoRspExtInfo implements IShortVideoRspExtInfo {

                    /**
                     * Constructs a new ShortVideoRspExtInfo.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IShortVideoRspExtInfo);

                    /** ShortVideoRspExtInfo uint32Cmd. */
                    public uint32Cmd: number;

                    /** ShortVideoRspExtInfo uint64SessionId. */
                    public uint64SessionId: (number|Long);

                    /** ShortVideoRspExtInfo int32Retcode. */
                    public int32Retcode: number;

                    /** ShortVideoRspExtInfo bytesErrinfo. */
                    public bytesErrinfo: Uint8Array;

                    /** ShortVideoRspExtInfo msgThumbinfo. */
                    public msgThumbinfo?: (com.tencent.mobileqq.highway.IPicInfo|null);

                    /** ShortVideoRspExtInfo msgVideoinfo. */
                    public msgVideoinfo?: (com.tencent.mobileqq.highway.IVideoInfo|null);

                    /** ShortVideoRspExtInfo msgShortvideoSureRsp. */
                    public msgShortvideoSureRsp?: (com.tencent.mobileqq.highway.IShortVideoSureRspInfo|null);

                    /** ShortVideoRspExtInfo uint32RetryFlag. */
                    public uint32RetryFlag: number;

                    /**
                     * Creates a new ShortVideoRspExtInfo instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns ShortVideoRspExtInfo instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IShortVideoRspExtInfo): com.tencent.mobileqq.highway.ShortVideoRspExtInfo;

                    /**
                     * Encodes the specified ShortVideoRspExtInfo message. Does not implicitly {@link com.tencent.mobileqq.highway.ShortVideoRspExtInfo.verify|verify} messages.
                     * @param message ShortVideoRspExtInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IShortVideoRspExtInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified ShortVideoRspExtInfo message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.ShortVideoRspExtInfo.verify|verify} messages.
                     * @param message ShortVideoRspExtInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IShortVideoRspExtInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a ShortVideoRspExtInfo message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns ShortVideoRspExtInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.ShortVideoRspExtInfo;

                    /**
                     * Decodes a ShortVideoRspExtInfo message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns ShortVideoRspExtInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.ShortVideoRspExtInfo;

                    /**
                     * Verifies a ShortVideoRspExtInfo message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a ShortVideoRspExtInfo message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns ShortVideoRspExtInfo
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.ShortVideoRspExtInfo;

                    /**
                     * Creates a plain object from a ShortVideoRspExtInfo message. Also converts values to other types if specified.
                     * @param message ShortVideoRspExtInfo
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.ShortVideoRspExtInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this ShortVideoRspExtInfo to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for ShortVideoRspExtInfo
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of an UploadPicExtInfo. */
                interface IUploadPicExtInfo {

                    /** UploadPicExtInfo bytesFileResid */
                    bytesFileResid?: (Uint8Array|null);

                    /** UploadPicExtInfo bytesDownloadUrl */
                    bytesDownloadUrl?: (Uint8Array|null);

                    /** UploadPicExtInfo bytesThumbDownloadUrl */
                    bytesThumbDownloadUrl?: (Uint8Array|null);
                }

                /** Represents an UploadPicExtInfo. */
                class UploadPicExtInfo implements IUploadPicExtInfo {

                    /**
                     * Constructs a new UploadPicExtInfo.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IUploadPicExtInfo);

                    /** UploadPicExtInfo bytesFileResid. */
                    public bytesFileResid: Uint8Array;

                    /** UploadPicExtInfo bytesDownloadUrl. */
                    public bytesDownloadUrl: Uint8Array;

                    /** UploadPicExtInfo bytesThumbDownloadUrl. */
                    public bytesThumbDownloadUrl: Uint8Array;

                    /**
                     * Creates a new UploadPicExtInfo instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns UploadPicExtInfo instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IUploadPicExtInfo): com.tencent.mobileqq.highway.UploadPicExtInfo;

                    /**
                     * Encodes the specified UploadPicExtInfo message. Does not implicitly {@link com.tencent.mobileqq.highway.UploadPicExtInfo.verify|verify} messages.
                     * @param message UploadPicExtInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IUploadPicExtInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified UploadPicExtInfo message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.UploadPicExtInfo.verify|verify} messages.
                     * @param message UploadPicExtInfo message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IUploadPicExtInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes an UploadPicExtInfo message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns UploadPicExtInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.UploadPicExtInfo;

                    /**
                     * Decodes an UploadPicExtInfo message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns UploadPicExtInfo
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.UploadPicExtInfo;

                    /**
                     * Verifies an UploadPicExtInfo message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates an UploadPicExtInfo message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns UploadPicExtInfo
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.UploadPicExtInfo;

                    /**
                     * Creates a plain object from an UploadPicExtInfo message. Also converts values to other types if specified.
                     * @param message UploadPicExtInfo
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.UploadPicExtInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this UploadPicExtInfo to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for UploadPicExtInfo
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a StoryVideoExtReq. */
                interface IStoryVideoExtReq {
                }

                /** Represents a StoryVideoExtReq. */
                class StoryVideoExtReq implements IStoryVideoExtReq {

                    /**
                     * Constructs a new StoryVideoExtReq.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IStoryVideoExtReq);

                    /**
                     * Creates a new StoryVideoExtReq instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns StoryVideoExtReq instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IStoryVideoExtReq): com.tencent.mobileqq.highway.StoryVideoExtReq;

                    /**
                     * Encodes the specified StoryVideoExtReq message. Does not implicitly {@link com.tencent.mobileqq.highway.StoryVideoExtReq.verify|verify} messages.
                     * @param message StoryVideoExtReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IStoryVideoExtReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified StoryVideoExtReq message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.StoryVideoExtReq.verify|verify} messages.
                     * @param message StoryVideoExtReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IStoryVideoExtReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a StoryVideoExtReq message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns StoryVideoExtReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.StoryVideoExtReq;

                    /**
                     * Decodes a StoryVideoExtReq message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns StoryVideoExtReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.StoryVideoExtReq;

                    /**
                     * Verifies a StoryVideoExtReq message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a StoryVideoExtReq message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns StoryVideoExtReq
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.StoryVideoExtReq;

                    /**
                     * Creates a plain object from a StoryVideoExtReq message. Also converts values to other types if specified.
                     * @param message StoryVideoExtReq
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.StoryVideoExtReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this StoryVideoExtReq to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for StoryVideoExtReq
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a StoryVideoExtRsp. */
                interface IStoryVideoExtRsp {

                    /** StoryVideoExtRsp int32Retcode */
                    int32Retcode?: (number|null);

                    /** StoryVideoExtRsp bytesMsg */
                    bytesMsg?: (Uint8Array|null);

                    /** StoryVideoExtRsp bytesCdnUrl */
                    bytesCdnUrl?: (Uint8Array|null);

                    /** StoryVideoExtRsp bytesFileKey */
                    bytesFileKey?: (Uint8Array|null);

                    /** StoryVideoExtRsp bytesFileId */
                    bytesFileId?: (Uint8Array|null);
                }

                /** Represents a StoryVideoExtRsp. */
                class StoryVideoExtRsp implements IStoryVideoExtRsp {

                    /**
                     * Constructs a new StoryVideoExtRsp.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IStoryVideoExtRsp);

                    /** StoryVideoExtRsp int32Retcode. */
                    public int32Retcode: number;

                    /** StoryVideoExtRsp bytesMsg. */
                    public bytesMsg: Uint8Array;

                    /** StoryVideoExtRsp bytesCdnUrl. */
                    public bytesCdnUrl: Uint8Array;

                    /** StoryVideoExtRsp bytesFileKey. */
                    public bytesFileKey: Uint8Array;

                    /** StoryVideoExtRsp bytesFileId. */
                    public bytesFileId: Uint8Array;

                    /**
                     * Creates a new StoryVideoExtRsp instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns StoryVideoExtRsp instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IStoryVideoExtRsp): com.tencent.mobileqq.highway.StoryVideoExtRsp;

                    /**
                     * Encodes the specified StoryVideoExtRsp message. Does not implicitly {@link com.tencent.mobileqq.highway.StoryVideoExtRsp.verify|verify} messages.
                     * @param message StoryVideoExtRsp message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IStoryVideoExtRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified StoryVideoExtRsp message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.StoryVideoExtRsp.verify|verify} messages.
                     * @param message StoryVideoExtRsp message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IStoryVideoExtRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a StoryVideoExtRsp message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns StoryVideoExtRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.StoryVideoExtRsp;

                    /**
                     * Decodes a StoryVideoExtRsp message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns StoryVideoExtRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.StoryVideoExtRsp;

                    /**
                     * Verifies a StoryVideoExtRsp message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a StoryVideoExtRsp message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns StoryVideoExtRsp
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.StoryVideoExtRsp;

                    /**
                     * Creates a plain object from a StoryVideoExtRsp message. Also converts values to other types if specified.
                     * @param message StoryVideoExtRsp
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.StoryVideoExtRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this StoryVideoExtRsp to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for StoryVideoExtRsp
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a QQVoiceExtReq. */
                interface IQQVoiceExtReq {

                    /** QQVoiceExtReq bytesQid */
                    bytesQid?: (Uint8Array|null);

                    /** QQVoiceExtReq uint32Fmt */
                    uint32Fmt?: (number|null);

                    /** QQVoiceExtReq uint32Rate */
                    uint32Rate?: (number|null);

                    /** QQVoiceExtReq uint32Bits */
                    uint32Bits?: (number|null);

                    /** QQVoiceExtReq uint32Channel */
                    uint32Channel?: (number|null);

                    /** QQVoiceExtReq uint32Pinyin */
                    uint32Pinyin?: (number|null);
                }

                /** Represents a QQVoiceExtReq. */
                class QQVoiceExtReq implements IQQVoiceExtReq {

                    /**
                     * Constructs a new QQVoiceExtReq.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IQQVoiceExtReq);

                    /** QQVoiceExtReq bytesQid. */
                    public bytesQid: Uint8Array;

                    /** QQVoiceExtReq uint32Fmt. */
                    public uint32Fmt: number;

                    /** QQVoiceExtReq uint32Rate. */
                    public uint32Rate: number;

                    /** QQVoiceExtReq uint32Bits. */
                    public uint32Bits: number;

                    /** QQVoiceExtReq uint32Channel. */
                    public uint32Channel: number;

                    /** QQVoiceExtReq uint32Pinyin. */
                    public uint32Pinyin: number;

                    /**
                     * Creates a new QQVoiceExtReq instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns QQVoiceExtReq instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IQQVoiceExtReq): com.tencent.mobileqq.highway.QQVoiceExtReq;

                    /**
                     * Encodes the specified QQVoiceExtReq message. Does not implicitly {@link com.tencent.mobileqq.highway.QQVoiceExtReq.verify|verify} messages.
                     * @param message QQVoiceExtReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IQQVoiceExtReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified QQVoiceExtReq message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.QQVoiceExtReq.verify|verify} messages.
                     * @param message QQVoiceExtReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IQQVoiceExtReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a QQVoiceExtReq message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns QQVoiceExtReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.QQVoiceExtReq;

                    /**
                     * Decodes a QQVoiceExtReq message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns QQVoiceExtReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.QQVoiceExtReq;

                    /**
                     * Verifies a QQVoiceExtReq message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a QQVoiceExtReq message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns QQVoiceExtReq
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.QQVoiceExtReq;

                    /**
                     * Creates a plain object from a QQVoiceExtReq message. Also converts values to other types if specified.
                     * @param message QQVoiceExtReq
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.QQVoiceExtReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this QQVoiceExtReq to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for QQVoiceExtReq
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a QQVoiceResult. */
                interface IQQVoiceResult {

                    /** QQVoiceResult bytesText */
                    bytesText?: (Uint8Array|null);

                    /** QQVoiceResult bytesPinyin */
                    bytesPinyin?: (Uint8Array|null);

                    /** QQVoiceResult uint32Source */
                    uint32Source?: (number|null);
                }

                /** Represents a QQVoiceResult. */
                class QQVoiceResult implements IQQVoiceResult {

                    /**
                     * Constructs a new QQVoiceResult.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IQQVoiceResult);

                    /** QQVoiceResult bytesText. */
                    public bytesText: Uint8Array;

                    /** QQVoiceResult bytesPinyin. */
                    public bytesPinyin: Uint8Array;

                    /** QQVoiceResult uint32Source. */
                    public uint32Source: number;

                    /**
                     * Creates a new QQVoiceResult instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns QQVoiceResult instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IQQVoiceResult): com.tencent.mobileqq.highway.QQVoiceResult;

                    /**
                     * Encodes the specified QQVoiceResult message. Does not implicitly {@link com.tencent.mobileqq.highway.QQVoiceResult.verify|verify} messages.
                     * @param message QQVoiceResult message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IQQVoiceResult, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified QQVoiceResult message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.QQVoiceResult.verify|verify} messages.
                     * @param message QQVoiceResult message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IQQVoiceResult, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a QQVoiceResult message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns QQVoiceResult
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.QQVoiceResult;

                    /**
                     * Decodes a QQVoiceResult message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns QQVoiceResult
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.QQVoiceResult;

                    /**
                     * Verifies a QQVoiceResult message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a QQVoiceResult message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns QQVoiceResult
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.QQVoiceResult;

                    /**
                     * Creates a plain object from a QQVoiceResult message. Also converts values to other types if specified.
                     * @param message QQVoiceResult
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.QQVoiceResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this QQVoiceResult to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for QQVoiceResult
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a QQVoiceExtRsp. */
                interface IQQVoiceExtRsp {

                    /** QQVoiceExtRsp bytesQid */
                    bytesQid?: (Uint8Array|null);

                    /** QQVoiceExtRsp int32Retcode */
                    int32Retcode?: (number|null);

                    /** QQVoiceExtRsp msgResult */
                    msgResult?: (com.tencent.mobileqq.highway.IQQVoiceResult[]|null);
                }

                /** Represents a QQVoiceExtRsp. */
                class QQVoiceExtRsp implements IQQVoiceExtRsp {

                    /**
                     * Constructs a new QQVoiceExtRsp.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.IQQVoiceExtRsp);

                    /** QQVoiceExtRsp bytesQid. */
                    public bytesQid: Uint8Array;

                    /** QQVoiceExtRsp int32Retcode. */
                    public int32Retcode: number;

                    /** QQVoiceExtRsp msgResult. */
                    public msgResult: com.tencent.mobileqq.highway.IQQVoiceResult[];

                    /**
                     * Creates a new QQVoiceExtRsp instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns QQVoiceExtRsp instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.IQQVoiceExtRsp): com.tencent.mobileqq.highway.QQVoiceExtRsp;

                    /**
                     * Encodes the specified QQVoiceExtRsp message. Does not implicitly {@link com.tencent.mobileqq.highway.QQVoiceExtRsp.verify|verify} messages.
                     * @param message QQVoiceExtRsp message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.IQQVoiceExtRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified QQVoiceExtRsp message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.QQVoiceExtRsp.verify|verify} messages.
                     * @param message QQVoiceExtRsp message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.IQQVoiceExtRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a QQVoiceExtRsp message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns QQVoiceExtRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.QQVoiceExtRsp;

                    /**
                     * Decodes a QQVoiceExtRsp message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns QQVoiceExtRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.QQVoiceExtRsp;

                    /**
                     * Verifies a QQVoiceExtRsp message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a QQVoiceExtRsp message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns QQVoiceExtRsp
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.QQVoiceExtRsp;

                    /**
                     * Creates a plain object from a QQVoiceExtRsp message. Also converts values to other types if specified.
                     * @param message QQVoiceExtRsp
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.QQVoiceExtRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this QQVoiceExtRsp to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for QQVoiceExtRsp
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a CommFileExtReq. */
                interface ICommFileExtReq {

                    /** CommFileExtReq uint32ActionType */
                    uint32ActionType?: (number|null);

                    /** CommFileExtReq bytesUuid */
                    bytesUuid?: (Uint8Array|null);
                }

                /** Represents a CommFileExtReq. */
                class CommFileExtReq implements ICommFileExtReq {

                    /**
                     * Constructs a new CommFileExtReq.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.ICommFileExtReq);

                    /** CommFileExtReq uint32ActionType. */
                    public uint32ActionType: number;

                    /** CommFileExtReq bytesUuid. */
                    public bytesUuid: Uint8Array;

                    /**
                     * Creates a new CommFileExtReq instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns CommFileExtReq instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.ICommFileExtReq): com.tencent.mobileqq.highway.CommFileExtReq;

                    /**
                     * Encodes the specified CommFileExtReq message. Does not implicitly {@link com.tencent.mobileqq.highway.CommFileExtReq.verify|verify} messages.
                     * @param message CommFileExtReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.ICommFileExtReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified CommFileExtReq message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.CommFileExtReq.verify|verify} messages.
                     * @param message CommFileExtReq message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.ICommFileExtReq, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a CommFileExtReq message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns CommFileExtReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.CommFileExtReq;

                    /**
                     * Decodes a CommFileExtReq message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns CommFileExtReq
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.CommFileExtReq;

                    /**
                     * Verifies a CommFileExtReq message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a CommFileExtReq message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns CommFileExtReq
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.CommFileExtReq;

                    /**
                     * Creates a plain object from a CommFileExtReq message. Also converts values to other types if specified.
                     * @param message CommFileExtReq
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.CommFileExtReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this CommFileExtReq to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for CommFileExtReq
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a CommFileExtRsp. */
                interface ICommFileExtRsp {

                    /** CommFileExtRsp int32Retcode */
                    int32Retcode?: (number|null);

                    /** CommFileExtRsp bytesDownloadUrl */
                    bytesDownloadUrl?: (Uint8Array|null);
                }

                /** Represents a CommFileExtRsp. */
                class CommFileExtRsp implements ICommFileExtRsp {

                    /**
                     * Constructs a new CommFileExtRsp.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: com.tencent.mobileqq.highway.ICommFileExtRsp);

                    /** CommFileExtRsp int32Retcode. */
                    public int32Retcode: number;

                    /** CommFileExtRsp bytesDownloadUrl. */
                    public bytesDownloadUrl: Uint8Array;

                    /**
                     * Creates a new CommFileExtRsp instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns CommFileExtRsp instance
                     */
                    public static create(properties?: com.tencent.mobileqq.highway.ICommFileExtRsp): com.tencent.mobileqq.highway.CommFileExtRsp;

                    /**
                     * Encodes the specified CommFileExtRsp message. Does not implicitly {@link com.tencent.mobileqq.highway.CommFileExtRsp.verify|verify} messages.
                     * @param message CommFileExtRsp message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: com.tencent.mobileqq.highway.ICommFileExtRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified CommFileExtRsp message, length delimited. Does not implicitly {@link com.tencent.mobileqq.highway.CommFileExtRsp.verify|verify} messages.
                     * @param message CommFileExtRsp message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: com.tencent.mobileqq.highway.ICommFileExtRsp, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a CommFileExtRsp message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns CommFileExtRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.mobileqq.highway.CommFileExtRsp;

                    /**
                     * Decodes a CommFileExtRsp message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns CommFileExtRsp
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.mobileqq.highway.CommFileExtRsp;

                    /**
                     * Verifies a CommFileExtRsp message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a CommFileExtRsp message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns CommFileExtRsp
                     */
                    public static fromObject(object: { [k: string]: any }): com.tencent.mobileqq.highway.CommFileExtRsp;

                    /**
                     * Creates a plain object from a CommFileExtRsp message. Also converts values to other types if specified.
                     * @param message CommFileExtRsp
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: com.tencent.mobileqq.highway.CommFileExtRsp, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this CommFileExtRsp to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for CommFileExtRsp
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }
            }
        }

        /** Namespace trpcprotocol. */
        namespace trpcprotocol {

            /** Namespace qqlog. */
            namespace qqlog {

                /** Namespace qqlog_manage. */
                namespace qqlog_manage {

                    /** Cmd enum. */
                    enum Cmd {
                        CMD_UNDEFINED = 0,
                        CMD_UPLOAD_LOG = 1,
                        CMD_SET_LOG_LEVEL = 2,
                        CMD_SET_LOG_LEVEL_AND_UPLOAD_LOG = 3
                    }

                    /** LogLevel enum. */
                    enum LogLevel {
                        LOG_LEVEL_OFF = 0,
                        LOG_LEVEL_EVENT = 1,
                        LOG_LEVEL_WARN = 2,
                        LOG_LEVEL_INFO = 3,
                        LOG_LEVEL_DEBUG = 4
                    }

                    /** Properties of a Param. */
                    interface IParam {

                        /** Param key */
                        key?: (string|null);

                        /** Param value */
                        value?: (string|null);
                    }

                    /** Represents a Param. */
                    class Param implements IParam {

                        /**
                         * Constructs a new Param.
                         * @param [properties] Properties to set
                         */
                        constructor(properties?: com.tencent.trpcprotocol.qqlog.qqlog_manage.IParam);

                        /** Param key. */
                        public key: string;

                        /** Param value. */
                        public value: string;

                        /**
                         * Creates a new Param instance using the specified properties.
                         * @param [properties] Properties to set
                         * @returns Param instance
                         */
                        public static create(properties?: com.tencent.trpcprotocol.qqlog.qqlog_manage.IParam): com.tencent.trpcprotocol.qqlog.qqlog_manage.Param;

                        /**
                         * Encodes the specified Param message. Does not implicitly {@link com.tencent.trpcprotocol.qqlog.qqlog_manage.Param.verify|verify} messages.
                         * @param message Param message or plain object to encode
                         * @param [writer] Writer to encode to
                         * @returns Writer
                         */
                        public static encode(message: com.tencent.trpcprotocol.qqlog.qqlog_manage.IParam, writer?: $protobuf.Writer): $protobuf.Writer;

                        /**
                         * Encodes the specified Param message, length delimited. Does not implicitly {@link com.tencent.trpcprotocol.qqlog.qqlog_manage.Param.verify|verify} messages.
                         * @param message Param message or plain object to encode
                         * @param [writer] Writer to encode to
                         * @returns Writer
                         */
                        public static encodeDelimited(message: com.tencent.trpcprotocol.qqlog.qqlog_manage.IParam, writer?: $protobuf.Writer): $protobuf.Writer;

                        /**
                         * Decodes a Param message from the specified reader or buffer.
                         * @param reader Reader or buffer to decode from
                         * @param [length] Message length if known beforehand
                         * @returns Param
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.trpcprotocol.qqlog.qqlog_manage.Param;

                        /**
                         * Decodes a Param message from the specified reader or buffer, length delimited.
                         * @param reader Reader or buffer to decode from
                         * @returns Param
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.trpcprotocol.qqlog.qqlog_manage.Param;

                        /**
                         * Verifies a Param message.
                         * @param message Plain object to verify
                         * @returns `null` if valid, otherwise the reason why it is not
                         */
                        public static verify(message: { [k: string]: any }): (string|null);

                        /**
                         * Creates a Param message from a plain object. Also converts values to their respective internal types.
                         * @param object Plain object
                         * @returns Param
                         */
                        public static fromObject(object: { [k: string]: any }): com.tencent.trpcprotocol.qqlog.qqlog_manage.Param;

                        /**
                         * Creates a plain object from a Param message. Also converts values to other types if specified.
                         * @param message Param
                         * @param [options] Conversion options
                         * @returns Plain object
                         */
                        public static toObject(message: com.tencent.trpcprotocol.qqlog.qqlog_manage.Param, options?: $protobuf.IConversionOptions): { [k: string]: any };

                        /**
                         * Converts this Param to JSON.
                         * @returns JSON object
                         */
                        public toJSON(): { [k: string]: any };

                        /**
                         * Gets the default type url for Param
                         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                         * @returns The default type url
                         */
                        public static getTypeUrl(typeUrlPrefix?: string): string;
                    }

                    /** Properties of a MsgBody. */
                    interface IMsgBody {

                        /** MsgBody cmd */
                        cmd?: (com.tencent.trpcprotocol.qqlog.qqlog_manage.Cmd|null);

                        /** MsgBody seq */
                        seq?: (number|Long|null);

                        /** MsgBody logTag */
                        logTag?: (string|null);

                        /** MsgBody startTime */
                        startTime?: (number|Long|null);

                        /** MsgBody endTime */
                        endTime?: (number|Long|null);

                        /** MsgBody logSize */
                        logSize?: (number|null);

                        /** MsgBody logField */
                        logField?: (number|null);

                        /** MsgBody platform */
                        platform?: (number|null);

                        /** MsgBody product */
                        product?: (number|null);

                        /** MsgBody logLevel */
                        logLevel?: (com.tencent.trpcprotocol.qqlog.qqlog_manage.LogLevel|null);

                        /** MsgBody logLevelExpireTime */
                        logLevelExpireTime?: (number|Long|null);

                        /** MsgBody params */
                        params?: (com.tencent.trpcprotocol.qqlog.qqlog_manage.IParam[]|null);
                    }

                    /** Represents a MsgBody. */
                    class MsgBody implements IMsgBody {

                        /**
                         * Constructs a new MsgBody.
                         * @param [properties] Properties to set
                         */
                        constructor(properties?: com.tencent.trpcprotocol.qqlog.qqlog_manage.IMsgBody);

                        /** MsgBody cmd. */
                        public cmd: com.tencent.trpcprotocol.qqlog.qqlog_manage.Cmd;

                        /** MsgBody seq. */
                        public seq: (number|Long);

                        /** MsgBody logTag. */
                        public logTag: string;

                        /** MsgBody startTime. */
                        public startTime: (number|Long);

                        /** MsgBody endTime. */
                        public endTime: (number|Long);

                        /** MsgBody logSize. */
                        public logSize: number;

                        /** MsgBody logField. */
                        public logField: number;

                        /** MsgBody platform. */
                        public platform: number;

                        /** MsgBody product. */
                        public product: number;

                        /** MsgBody logLevel. */
                        public logLevel: com.tencent.trpcprotocol.qqlog.qqlog_manage.LogLevel;

                        /** MsgBody logLevelExpireTime. */
                        public logLevelExpireTime: (number|Long);

                        /** MsgBody params. */
                        public params: com.tencent.trpcprotocol.qqlog.qqlog_manage.IParam[];

                        /**
                         * Creates a new MsgBody instance using the specified properties.
                         * @param [properties] Properties to set
                         * @returns MsgBody instance
                         */
                        public static create(properties?: com.tencent.trpcprotocol.qqlog.qqlog_manage.IMsgBody): com.tencent.trpcprotocol.qqlog.qqlog_manage.MsgBody;

                        /**
                         * Encodes the specified MsgBody message. Does not implicitly {@link com.tencent.trpcprotocol.qqlog.qqlog_manage.MsgBody.verify|verify} messages.
                         * @param message MsgBody message or plain object to encode
                         * @param [writer] Writer to encode to
                         * @returns Writer
                         */
                        public static encode(message: com.tencent.trpcprotocol.qqlog.qqlog_manage.IMsgBody, writer?: $protobuf.Writer): $protobuf.Writer;

                        /**
                         * Encodes the specified MsgBody message, length delimited. Does not implicitly {@link com.tencent.trpcprotocol.qqlog.qqlog_manage.MsgBody.verify|verify} messages.
                         * @param message MsgBody message or plain object to encode
                         * @param [writer] Writer to encode to
                         * @returns Writer
                         */
                        public static encodeDelimited(message: com.tencent.trpcprotocol.qqlog.qqlog_manage.IMsgBody, writer?: $protobuf.Writer): $protobuf.Writer;

                        /**
                         * Decodes a MsgBody message from the specified reader or buffer.
                         * @param reader Reader or buffer to decode from
                         * @param [length] Message length if known beforehand
                         * @returns MsgBody
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): com.tencent.trpcprotocol.qqlog.qqlog_manage.MsgBody;

                        /**
                         * Decodes a MsgBody message from the specified reader or buffer, length delimited.
                         * @param reader Reader or buffer to decode from
                         * @returns MsgBody
                         * @throws {Error} If the payload is not a reader or valid buffer
                         * @throws {$protobuf.util.ProtocolError} If required fields are missing
                         */
                        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): com.tencent.trpcprotocol.qqlog.qqlog_manage.MsgBody;

                        /**
                         * Verifies a MsgBody message.
                         * @param message Plain object to verify
                         * @returns `null` if valid, otherwise the reason why it is not
                         */
                        public static verify(message: { [k: string]: any }): (string|null);

                        /**
                         * Creates a MsgBody message from a plain object. Also converts values to their respective internal types.
                         * @param object Plain object
                         * @returns MsgBody
                         */
                        public static fromObject(object: { [k: string]: any }): com.tencent.trpcprotocol.qqlog.qqlog_manage.MsgBody;

                        /**
                         * Creates a plain object from a MsgBody message. Also converts values to other types if specified.
                         * @param message MsgBody
                         * @param [options] Conversion options
                         * @returns Plain object
                         */
                        public static toObject(message: com.tencent.trpcprotocol.qqlog.qqlog_manage.MsgBody, options?: $protobuf.IConversionOptions): { [k: string]: any };

                        /**
                         * Converts this MsgBody to JSON.
                         * @returns JSON object
                         */
                        public toJSON(): { [k: string]: any };

                        /**
                         * Gets the default type url for MsgBody
                         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                         * @returns The default type url
                         */
                        public static getTypeUrl(typeUrlPrefix?: string): string;
                    }
                }
            }
        }
    }
}

/** Namespace tencent. */
export namespace tencent {

    /** Namespace im. */
    namespace im {

        /** Namespace msg. */
        namespace msg {

            /** Properties of a MsgBody. */
            interface IMsgBody {

                /** MsgBody richText */
                richText?: (tencent.im.msg.IRichText|null);

                /** MsgBody msgContent */
                msgContent?: (Uint8Array|null);

                /** MsgBody msgEncryptContent */
                msgEncryptContent?: (Uint8Array|null);
            }

            /** Represents a MsgBody. */
            class MsgBody implements IMsgBody {

                /**
                 * Constructs a new MsgBody.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IMsgBody);

                /** MsgBody richText. */
                public richText?: (tencent.im.msg.IRichText|null);

                /** MsgBody msgContent. */
                public msgContent: Uint8Array;

                /** MsgBody msgEncryptContent. */
                public msgEncryptContent: Uint8Array;

                /**
                 * Creates a new MsgBody instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns MsgBody instance
                 */
                public static create(properties?: tencent.im.msg.IMsgBody): tencent.im.msg.MsgBody;

                /**
                 * Encodes the specified MsgBody message. Does not implicitly {@link tencent.im.msg.MsgBody.verify|verify} messages.
                 * @param message MsgBody message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IMsgBody, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified MsgBody message, length delimited. Does not implicitly {@link tencent.im.msg.MsgBody.verify|verify} messages.
                 * @param message MsgBody message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IMsgBody, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a MsgBody message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns MsgBody
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.MsgBody;

                /**
                 * Decodes a MsgBody message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns MsgBody
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.MsgBody;

                /**
                 * Verifies a MsgBody message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a MsgBody message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns MsgBody
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.MsgBody;

                /**
                 * Creates a plain object from a MsgBody message. Also converts values to other types if specified.
                 * @param message MsgBody
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.MsgBody, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this MsgBody to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for MsgBody
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a RichText. */
            interface IRichText {

                /** RichText attr */
                attr?: (tencent.im.msg.IAttr|null);

                /** RichText elems */
                elems?: (tencent.im.msg.IElem[]|null);

                /** RichText notOnlineFile */
                notOnlineFile?: (tencent.im.msg.INotOnlineFile|null);

                /** RichText ptt */
                ptt?: (tencent.im.msg.IPtt|null);

                /** RichText tmpPtt */
                tmpPtt?: (tencent.im.msg.ITmpPtt|null);

                /** RichText trans_211TmpMsg */
                trans_211TmpMsg?: (tencent.im.msg.ITrans211TmpMsg|null);
            }

            /** Represents a RichText. */
            class RichText implements IRichText {

                /**
                 * Constructs a new RichText.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IRichText);

                /** RichText attr. */
                public attr?: (tencent.im.msg.IAttr|null);

                /** RichText elems. */
                public elems: tencent.im.msg.IElem[];

                /** RichText notOnlineFile. */
                public notOnlineFile?: (tencent.im.msg.INotOnlineFile|null);

                /** RichText ptt. */
                public ptt?: (tencent.im.msg.IPtt|null);

                /** RichText tmpPtt. */
                public tmpPtt?: (tencent.im.msg.ITmpPtt|null);

                /** RichText trans_211TmpMsg. */
                public trans_211TmpMsg?: (tencent.im.msg.ITrans211TmpMsg|null);

                /**
                 * Creates a new RichText instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RichText instance
                 */
                public static create(properties?: tencent.im.msg.IRichText): tencent.im.msg.RichText;

                /**
                 * Encodes the specified RichText message. Does not implicitly {@link tencent.im.msg.RichText.verify|verify} messages.
                 * @param message RichText message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IRichText, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RichText message, length delimited. Does not implicitly {@link tencent.im.msg.RichText.verify|verify} messages.
                 * @param message RichText message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IRichText, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RichText message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RichText
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.RichText;

                /**
                 * Decodes a RichText message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RichText
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.RichText;

                /**
                 * Verifies a RichText message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RichText message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RichText
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.RichText;

                /**
                 * Creates a plain object from a RichText message. Also converts values to other types if specified.
                 * @param message RichText
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.RichText, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RichText to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RichText
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Trans211TmpMsg. */
            interface ITrans211TmpMsg {

                /** Trans211TmpMsg bytesMsgBody */
                bytesMsgBody?: (Uint8Array|null);

                /** Trans211TmpMsg uint32C2cCmd */
                uint32C2cCmd?: (number|null);
            }

            /** Represents a Trans211TmpMsg. */
            class Trans211TmpMsg implements ITrans211TmpMsg {

                /**
                 * Constructs a new Trans211TmpMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ITrans211TmpMsg);

                /** Trans211TmpMsg bytesMsgBody. */
                public bytesMsgBody: Uint8Array;

                /** Trans211TmpMsg uint32C2cCmd. */
                public uint32C2cCmd: number;

                /**
                 * Creates a new Trans211TmpMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Trans211TmpMsg instance
                 */
                public static create(properties?: tencent.im.msg.ITrans211TmpMsg): tencent.im.msg.Trans211TmpMsg;

                /**
                 * Encodes the specified Trans211TmpMsg message. Does not implicitly {@link tencent.im.msg.Trans211TmpMsg.verify|verify} messages.
                 * @param message Trans211TmpMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ITrans211TmpMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Trans211TmpMsg message, length delimited. Does not implicitly {@link tencent.im.msg.Trans211TmpMsg.verify|verify} messages.
                 * @param message Trans211TmpMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ITrans211TmpMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Trans211TmpMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Trans211TmpMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.Trans211TmpMsg;

                /**
                 * Decodes a Trans211TmpMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Trans211TmpMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.Trans211TmpMsg;

                /**
                 * Verifies a Trans211TmpMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Trans211TmpMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Trans211TmpMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.Trans211TmpMsg;

                /**
                 * Creates a plain object from a Trans211TmpMsg message. Also converts values to other types if specified.
                 * @param message Trans211TmpMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.Trans211TmpMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Trans211TmpMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Trans211TmpMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an Attr. */
            interface IAttr {

                /** Attr codePage */
                codePage?: (number|null);

                /** Attr time */
                time?: (number|null);

                /** Attr random */
                random?: (number|null);

                /** Attr color */
                color?: (number|null);

                /** Attr size */
                size?: (number|null);

                /** Attr effect */
                effect?: (number|null);

                /** Attr charSet */
                charSet?: (number|null);

                /** Attr pitchAndFamily */
                pitchAndFamily?: (number|null);

                /** Attr fontName */
                fontName?: (string|null);

                /** Attr reserveData */
                reserveData?: (Uint8Array|null);
            }

            /** Represents an Attr. */
            class Attr implements IAttr {

                /**
                 * Constructs a new Attr.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IAttr);

                /** Attr codePage. */
                public codePage: number;

                /** Attr time. */
                public time: number;

                /** Attr random. */
                public random: number;

                /** Attr color. */
                public color: number;

                /** Attr size. */
                public size: number;

                /** Attr effect. */
                public effect: number;

                /** Attr charSet. */
                public charSet: number;

                /** Attr pitchAndFamily. */
                public pitchAndFamily: number;

                /** Attr fontName. */
                public fontName: string;

                /** Attr reserveData. */
                public reserveData: Uint8Array;

                /**
                 * Creates a new Attr instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Attr instance
                 */
                public static create(properties?: tencent.im.msg.IAttr): tencent.im.msg.Attr;

                /**
                 * Encodes the specified Attr message. Does not implicitly {@link tencent.im.msg.Attr.verify|verify} messages.
                 * @param message Attr message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IAttr, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Attr message, length delimited. Does not implicitly {@link tencent.im.msg.Attr.verify|verify} messages.
                 * @param message Attr message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IAttr, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an Attr message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Attr
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.Attr;

                /**
                 * Decodes an Attr message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Attr
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.Attr;

                /**
                 * Verifies an Attr message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an Attr message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Attr
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.Attr;

                /**
                 * Creates a plain object from an Attr message. Also converts values to other types if specified.
                 * @param message Attr
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.Attr, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Attr to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Attr
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an Elem. */
            interface IElem {

                /** Elem text */
                text?: (tencent.im.msg.IText|null);

                /** Elem face */
                face?: (tencent.im.msg.IFace|null);

                /** Elem onlineImage */
                onlineImage?: (tencent.im.msg.IOnlineImage|null);

                /** Elem notOnlineImage */
                notOnlineImage?: (tencent.im.msg.INotOnlineImage|null);

                /** Elem transElemInfo */
                transElemInfo?: (tencent.im.msg.ITransElem|null);

                /** Elem marketFace */
                marketFace?: (tencent.im.msg.IMarketFace|null);

                /** Elem elemFlags */
                elemFlags?: (tencent.im.msg.IElemFlags|null);

                /** Elem customFace */
                customFace?: (tencent.im.msg.ICustomFace|null);

                /** Elem elemFlags2 */
                elemFlags2?: (tencent.im.msg.IElemFlags2|null);

                /** Elem funFace */
                funFace?: (tencent.im.msg.IFunFace|null);

                /** Elem secretFile */
                secretFile?: (tencent.im.msg.ISecretFileMsg|null);

                /** Elem richMsg */
                richMsg?: (tencent.im.msg.IRichMsg|null);

                /** Elem groupFile */
                groupFile?: (tencent.im.msg.IGroupFile|null);

                /** Elem pubGroup */
                pubGroup?: (tencent.im.msg.IPubGroup|null);

                /** Elem marketTrans */
                marketTrans?: (tencent.im.msg.IMarketTrans|null);

                /** Elem extraInfo */
                extraInfo?: (tencent.im.msg.IExtraInfo|null);

                /** Elem shakeWindow */
                shakeWindow?: (tencent.im.msg.IShakeWindow|null);

                /** Elem pubAccount */
                pubAccount?: (tencent.im.msg.IPubAccount|null);

                /** Elem videoFile */
                videoFile?: (tencent.im.msg.IVideoFile|null);

                /** Elem tipsInfo */
                tipsInfo?: (tencent.im.msg.ITipsInfo|null);

                /** Elem anonGroupMsg */
                anonGroupMsg?: (tencent.im.msg.IAnonymousGroupMsg|null);

                /** Elem qqLiveOld */
                qqLiveOld?: (tencent.im.msg.IQQLiveOld|null);

                /** Elem lifeOnline */
                lifeOnline?: (tencent.im.msg.ILifeOnlineAccount|null);

                /** Elem qqwalletMsg */
                qqwalletMsg?: (tencent.im.msg.IQQWalletMsg|null);

                /** Elem crmElem */
                crmElem?: (tencent.im.msg.ICrmElem|null);

                /** Elem conferenceTipsInfo */
                conferenceTipsInfo?: (tencent.im.msg.IConferenceTipsInfo|null);

                /** Elem redbagInfo */
                redbagInfo?: (tencent.im.msg.IRedBagInfo|null);

                /** Elem lowVersionTips */
                lowVersionTips?: (tencent.im.msg.ILowVersionTips|null);

                /** Elem bankcodeCtrlInfo */
                bankcodeCtrlInfo?: (Uint8Array|null);

                /** Elem nearByMsg */
                nearByMsg?: (tencent.im.msg.INearByMessageType|null);

                /** Elem customElem */
                customElem?: (tencent.im.msg.ICustomElem|null);

                /** Elem locationInfo */
                locationInfo?: (tencent.im.msg.ILocationInfo|null);

                /** Elem pubAccInfo */
                pubAccInfo?: (tencent.im.msg.IPubAccInfo|null);

                /** Elem smallEmoji */
                smallEmoji?: (tencent.im.msg.ISmallEmoji|null);

                /** Elem fsjMsgElem */
                fsjMsgElem?: (tencent.im.msg.IFSJMessageElem|null);

                /** Elem arkApp */
                arkApp?: (tencent.im.msg.IArkAppElem|null);

                /** Elem generalFlags */
                generalFlags?: (tencent.im.msg.IGeneralFlags|null);

                /** Elem hcFlashPic */
                hcFlashPic?: (tencent.im.msg.ICustomFace|null);

                /** Elem deliverGiftMsg */
                deliverGiftMsg?: (tencent.im.msg.IDeliverGiftMsg|null);

                /** Elem bitappMsg */
                bitappMsg?: (tencent.im.msg.IBitAppMsg|null);

                /** Elem openQqData */
                openQqData?: (tencent.im.msg.IOpenQQData|null);

                /** Elem apolloMsg */
                apolloMsg?: (tencent.im.msg.IApolloActMsg|null);

                /** Elem groupPubAccInfo */
                groupPubAccInfo?: (tencent.im.msg.IGroupPubAccountInfo|null);

                /** Elem blessMsg */
                blessMsg?: (tencent.im.msg.IBlessingMessage|null);

                /** Elem srcMsg */
                srcMsg?: (tencent.im.msg.ISourceMsg|null);

                /** Elem lolaMsg */
                lolaMsg?: (tencent.im.msg.ILolaMsg|null);

                /** Ⱥ��Ӫ����Ϣ(������Ⱥ) */
                groupBusinessMsg?: (tencent.im.msg.IGroupBusinessMsg|null);

                /** Elem msgWorkflowNotify */
                msgWorkflowNotify?: (tencent.im.msg.IWorkflowNotifyMsg|null);

                /** Elem patElem */
                patElem?: (tencent.im.msg.IPatsElem|null);

                /** Elem groupPostElem */
                groupPostElem?: (tencent.im.msg.IGroupPostElem|null);

                /** Elem lightApp */
                lightApp?: (tencent.im.msg.ILightAppElem|null);

                /** Elem eimInfo */
                eimInfo?: (tencent.im.msg.IEIMInfo|null);

                /** Elem commonElem */
                commonElem?: (tencent.im.msg.ICommonElem|null);
            }

            /** Represents an Elem. */
            class Elem implements IElem {

                /**
                 * Constructs a new Elem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IElem);

                /** Elem text. */
                public text?: (tencent.im.msg.IText|null);

                /** Elem face. */
                public face?: (tencent.im.msg.IFace|null);

                /** Elem onlineImage. */
                public onlineImage?: (tencent.im.msg.IOnlineImage|null);

                /** Elem notOnlineImage. */
                public notOnlineImage?: (tencent.im.msg.INotOnlineImage|null);

                /** Elem transElemInfo. */
                public transElemInfo?: (tencent.im.msg.ITransElem|null);

                /** Elem marketFace. */
                public marketFace?: (tencent.im.msg.IMarketFace|null);

                /** Elem elemFlags. */
                public elemFlags?: (tencent.im.msg.IElemFlags|null);

                /** Elem customFace. */
                public customFace?: (tencent.im.msg.ICustomFace|null);

                /** Elem elemFlags2. */
                public elemFlags2?: (tencent.im.msg.IElemFlags2|null);

                /** Elem funFace. */
                public funFace?: (tencent.im.msg.IFunFace|null);

                /** Elem secretFile. */
                public secretFile?: (tencent.im.msg.ISecretFileMsg|null);

                /** Elem richMsg. */
                public richMsg?: (tencent.im.msg.IRichMsg|null);

                /** Elem groupFile. */
                public groupFile?: (tencent.im.msg.IGroupFile|null);

                /** Elem pubGroup. */
                public pubGroup?: (tencent.im.msg.IPubGroup|null);

                /** Elem marketTrans. */
                public marketTrans?: (tencent.im.msg.IMarketTrans|null);

                /** Elem extraInfo. */
                public extraInfo?: (tencent.im.msg.IExtraInfo|null);

                /** Elem shakeWindow. */
                public shakeWindow?: (tencent.im.msg.IShakeWindow|null);

                /** Elem pubAccount. */
                public pubAccount?: (tencent.im.msg.IPubAccount|null);

                /** Elem videoFile. */
                public videoFile?: (tencent.im.msg.IVideoFile|null);

                /** Elem tipsInfo. */
                public tipsInfo?: (tencent.im.msg.ITipsInfo|null);

                /** Elem anonGroupMsg. */
                public anonGroupMsg?: (tencent.im.msg.IAnonymousGroupMsg|null);

                /** Elem qqLiveOld. */
                public qqLiveOld?: (tencent.im.msg.IQQLiveOld|null);

                /** Elem lifeOnline. */
                public lifeOnline?: (tencent.im.msg.ILifeOnlineAccount|null);

                /** Elem qqwalletMsg. */
                public qqwalletMsg?: (tencent.im.msg.IQQWalletMsg|null);

                /** Elem crmElem. */
                public crmElem?: (tencent.im.msg.ICrmElem|null);

                /** Elem conferenceTipsInfo. */
                public conferenceTipsInfo?: (tencent.im.msg.IConferenceTipsInfo|null);

                /** Elem redbagInfo. */
                public redbagInfo?: (tencent.im.msg.IRedBagInfo|null);

                /** Elem lowVersionTips. */
                public lowVersionTips?: (tencent.im.msg.ILowVersionTips|null);

                /** Elem bankcodeCtrlInfo. */
                public bankcodeCtrlInfo: Uint8Array;

                /** Elem nearByMsg. */
                public nearByMsg?: (tencent.im.msg.INearByMessageType|null);

                /** Elem customElem. */
                public customElem?: (tencent.im.msg.ICustomElem|null);

                /** Elem locationInfo. */
                public locationInfo?: (tencent.im.msg.ILocationInfo|null);

                /** Elem pubAccInfo. */
                public pubAccInfo?: (tencent.im.msg.IPubAccInfo|null);

                /** Elem smallEmoji. */
                public smallEmoji?: (tencent.im.msg.ISmallEmoji|null);

                /** Elem fsjMsgElem. */
                public fsjMsgElem?: (tencent.im.msg.IFSJMessageElem|null);

                /** Elem arkApp. */
                public arkApp?: (tencent.im.msg.IArkAppElem|null);

                /** Elem generalFlags. */
                public generalFlags?: (tencent.im.msg.IGeneralFlags|null);

                /** Elem hcFlashPic. */
                public hcFlashPic?: (tencent.im.msg.ICustomFace|null);

                /** Elem deliverGiftMsg. */
                public deliverGiftMsg?: (tencent.im.msg.IDeliverGiftMsg|null);

                /** Elem bitappMsg. */
                public bitappMsg?: (tencent.im.msg.IBitAppMsg|null);

                /** Elem openQqData. */
                public openQqData?: (tencent.im.msg.IOpenQQData|null);

                /** Elem apolloMsg. */
                public apolloMsg?: (tencent.im.msg.IApolloActMsg|null);

                /** Elem groupPubAccInfo. */
                public groupPubAccInfo?: (tencent.im.msg.IGroupPubAccountInfo|null);

                /** Elem blessMsg. */
                public blessMsg?: (tencent.im.msg.IBlessingMessage|null);

                /** Elem srcMsg. */
                public srcMsg?: (tencent.im.msg.ISourceMsg|null);

                /** Elem lolaMsg. */
                public lolaMsg?: (tencent.im.msg.ILolaMsg|null);

                /** Ⱥ��Ӫ����Ϣ(������Ⱥ) */
                public groupBusinessMsg?: (tencent.im.msg.IGroupBusinessMsg|null);

                /** Elem msgWorkflowNotify. */
                public msgWorkflowNotify?: (tencent.im.msg.IWorkflowNotifyMsg|null);

                /** Elem patElem. */
                public patElem?: (tencent.im.msg.IPatsElem|null);

                /** Elem groupPostElem. */
                public groupPostElem?: (tencent.im.msg.IGroupPostElem|null);

                /** Elem lightApp. */
                public lightApp?: (tencent.im.msg.ILightAppElem|null);

                /** Elem eimInfo. */
                public eimInfo?: (tencent.im.msg.IEIMInfo|null);

                /** Elem commonElem. */
                public commonElem?: (tencent.im.msg.ICommonElem|null);

                /**
                 * Creates a new Elem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Elem instance
                 */
                public static create(properties?: tencent.im.msg.IElem): tencent.im.msg.Elem;

                /**
                 * Encodes the specified Elem message. Does not implicitly {@link tencent.im.msg.Elem.verify|verify} messages.
                 * @param message Elem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Elem message, length delimited. Does not implicitly {@link tencent.im.msg.Elem.verify|verify} messages.
                 * @param message Elem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an Elem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Elem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.Elem;

                /**
                 * Decodes an Elem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Elem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.Elem;

                /**
                 * Verifies an Elem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an Elem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Elem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.Elem;

                /**
                 * Creates a plain object from an Elem message. Also converts values to other types if specified.
                 * @param message Elem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.Elem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Elem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Elem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CommonElem. */
            interface ICommonElem {

                /** CommonElem uint32ServiceType */
                uint32ServiceType: number;

                /** CommonElem bytesPbElem */
                bytesPbElem?: (Uint8Array|null);

                /** CommonElem uint32BusinessType */
                uint32BusinessType?: (number|null);
            }

            /** Represents a CommonElem. */
            class CommonElem implements ICommonElem {

                /**
                 * Constructs a new CommonElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ICommonElem);

                /** CommonElem uint32ServiceType. */
                public uint32ServiceType: number;

                /** CommonElem bytesPbElem. */
                public bytesPbElem: Uint8Array;

                /** CommonElem uint32BusinessType. */
                public uint32BusinessType: number;

                /**
                 * Creates a new CommonElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CommonElem instance
                 */
                public static create(properties?: tencent.im.msg.ICommonElem): tencent.im.msg.CommonElem;

                /**
                 * Encodes the specified CommonElem message. Does not implicitly {@link tencent.im.msg.CommonElem.verify|verify} messages.
                 * @param message CommonElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ICommonElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CommonElem message, length delimited. Does not implicitly {@link tencent.im.msg.CommonElem.verify|verify} messages.
                 * @param message CommonElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ICommonElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CommonElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CommonElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.CommonElem;

                /**
                 * Decodes a CommonElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CommonElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.CommonElem;

                /**
                 * Verifies a CommonElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CommonElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CommonElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.CommonElem;

                /**
                 * Creates a plain object from a CommonElem message. Also converts values to other types if specified.
                 * @param message CommonElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.CommonElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CommonElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CommonElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GroupBusinessMsg. */
            interface IGroupBusinessMsg {

                /** GroupBusinessMsg uint32Flags */
                uint32Flags?: (number|null);

                /** GroupBusinessMsg bytesHeadUrl */
                bytesHeadUrl?: (Uint8Array|null);

                /** GroupBusinessMsg bytesHeadClkUrl */
                bytesHeadClkUrl?: (Uint8Array|null);

                /** GroupBusinessMsg bytesNick */
                bytesNick?: (Uint8Array|null);

                /** GroupBusinessMsg bytesNickColor */
                bytesNickColor?: (Uint8Array|null);

                /** GroupBusinessMsg bytesRank */
                bytesRank?: (Uint8Array|null);

                /** GroupBusinessMsg bytesRankColor */
                bytesRankColor?: (Uint8Array|null);

                /** GroupBusinessMsg bytesRankBgcolor */
                bytesRankBgcolor?: (Uint8Array|null);
            }

            /** Represents a GroupBusinessMsg. */
            class GroupBusinessMsg implements IGroupBusinessMsg {

                /**
                 * Constructs a new GroupBusinessMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IGroupBusinessMsg);

                /** GroupBusinessMsg uint32Flags. */
                public uint32Flags: number;

                /** GroupBusinessMsg bytesHeadUrl. */
                public bytesHeadUrl: Uint8Array;

                /** GroupBusinessMsg bytesHeadClkUrl. */
                public bytesHeadClkUrl: Uint8Array;

                /** GroupBusinessMsg bytesNick. */
                public bytesNick: Uint8Array;

                /** GroupBusinessMsg bytesNickColor. */
                public bytesNickColor: Uint8Array;

                /** GroupBusinessMsg bytesRank. */
                public bytesRank: Uint8Array;

                /** GroupBusinessMsg bytesRankColor. */
                public bytesRankColor: Uint8Array;

                /** GroupBusinessMsg bytesRankBgcolor. */
                public bytesRankBgcolor: Uint8Array;

                /**
                 * Creates a new GroupBusinessMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GroupBusinessMsg instance
                 */
                public static create(properties?: tencent.im.msg.IGroupBusinessMsg): tencent.im.msg.GroupBusinessMsg;

                /**
                 * Encodes the specified GroupBusinessMsg message. Does not implicitly {@link tencent.im.msg.GroupBusinessMsg.verify|verify} messages.
                 * @param message GroupBusinessMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IGroupBusinessMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GroupBusinessMsg message, length delimited. Does not implicitly {@link tencent.im.msg.GroupBusinessMsg.verify|verify} messages.
                 * @param message GroupBusinessMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IGroupBusinessMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GroupBusinessMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GroupBusinessMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.GroupBusinessMsg;

                /**
                 * Decodes a GroupBusinessMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GroupBusinessMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.GroupBusinessMsg;

                /**
                 * Verifies a GroupBusinessMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GroupBusinessMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GroupBusinessMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.GroupBusinessMsg;

                /**
                 * Creates a plain object from a GroupBusinessMsg message. Also converts values to other types if specified.
                 * @param message GroupBusinessMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.GroupBusinessMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GroupBusinessMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GroupBusinessMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a LolaMsg. */
            interface ILolaMsg {

                /** LolaMsg bytesMsgResid */
                bytesMsgResid?: (Uint8Array|null);

                /** LolaMsg bytesEncodeContent */
                bytesEncodeContent?: (Uint8Array|null);

                /** LolaMsg bytesLongMsgUrl */
                bytesLongMsgUrl?: (Uint8Array|null);

                /** LolaMsg bytesDownloadKey */
                bytesDownloadKey?: (Uint8Array|null);
            }

            /** Represents a LolaMsg. */
            class LolaMsg implements ILolaMsg {

                /**
                 * Constructs a new LolaMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ILolaMsg);

                /** LolaMsg bytesMsgResid. */
                public bytesMsgResid: Uint8Array;

                /** LolaMsg bytesEncodeContent. */
                public bytesEncodeContent: Uint8Array;

                /** LolaMsg bytesLongMsgUrl. */
                public bytesLongMsgUrl: Uint8Array;

                /** LolaMsg bytesDownloadKey. */
                public bytesDownloadKey: Uint8Array;

                /**
                 * Creates a new LolaMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns LolaMsg instance
                 */
                public static create(properties?: tencent.im.msg.ILolaMsg): tencent.im.msg.LolaMsg;

                /**
                 * Encodes the specified LolaMsg message. Does not implicitly {@link tencent.im.msg.LolaMsg.verify|verify} messages.
                 * @param message LolaMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ILolaMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified LolaMsg message, length delimited. Does not implicitly {@link tencent.im.msg.LolaMsg.verify|verify} messages.
                 * @param message LolaMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ILolaMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a LolaMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns LolaMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.LolaMsg;

                /**
                 * Decodes a LolaMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns LolaMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.LolaMsg;

                /**
                 * Verifies a LolaMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a LolaMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns LolaMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.LolaMsg;

                /**
                 * Creates a plain object from a LolaMsg message. Also converts values to other types if specified.
                 * @param message LolaMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.LolaMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this LolaMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for LolaMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GroupPubAccountInfo. */
            interface IGroupPubAccountInfo {

                /** GroupPubAccountInfo uint64PubAccount */
                uint64PubAccount?: (number|Long|null);
            }

            /** Represents a GroupPubAccountInfo. */
            class GroupPubAccountInfo implements IGroupPubAccountInfo {

                /**
                 * Constructs a new GroupPubAccountInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IGroupPubAccountInfo);

                /** GroupPubAccountInfo uint64PubAccount. */
                public uint64PubAccount: (number|Long);

                /**
                 * Creates a new GroupPubAccountInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GroupPubAccountInfo instance
                 */
                public static create(properties?: tencent.im.msg.IGroupPubAccountInfo): tencent.im.msg.GroupPubAccountInfo;

                /**
                 * Encodes the specified GroupPubAccountInfo message. Does not implicitly {@link tencent.im.msg.GroupPubAccountInfo.verify|verify} messages.
                 * @param message GroupPubAccountInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IGroupPubAccountInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GroupPubAccountInfo message, length delimited. Does not implicitly {@link tencent.im.msg.GroupPubAccountInfo.verify|verify} messages.
                 * @param message GroupPubAccountInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IGroupPubAccountInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GroupPubAccountInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GroupPubAccountInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.GroupPubAccountInfo;

                /**
                 * Decodes a GroupPubAccountInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GroupPubAccountInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.GroupPubAccountInfo;

                /**
                 * Verifies a GroupPubAccountInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GroupPubAccountInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GroupPubAccountInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.GroupPubAccountInfo;

                /**
                 * Creates a plain object from a GroupPubAccountInfo message. Also converts values to other types if specified.
                 * @param message GroupPubAccountInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.GroupPubAccountInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GroupPubAccountInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GroupPubAccountInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an ApolloActMsg. */
            interface IApolloActMsg {

                /** ApolloActMsg uint32ActionId */
                uint32ActionId?: (number|null);

                /** ApolloActMsg bytesActionName */
                bytesActionName?: (Uint8Array|null);

                /** ApolloActMsg bytesActionText */
                bytesActionText?: (Uint8Array|null);

                /** ApolloActMsg uint32Flag */
                uint32Flag?: (number|null);

                /** ApolloActMsg uint32PeerUin */
                uint32PeerUin?: (number|null);

                /** ApolloActMsg uint32SenderTs */
                uint32SenderTs?: (number|null);

                /** ApolloActMsg uint32PeerTs */
                uint32PeerTs?: (number|null);

                /** ApolloActMsg int32SenderStatus */
                int32SenderStatus?: (number|null);

                /** ApolloActMsg int32PeerStatus */
                int32PeerStatus?: (number|null);

                /** ApolloActMsg diytextId */
                diytextId?: (number|null);

                /** ApolloActMsg diytextContent */
                diytextContent?: (Uint8Array|null);

                /** ApolloActMsg inputText */
                inputText?: (Uint8Array|null);

                /** ApolloActMsg bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents an ApolloActMsg. */
            class ApolloActMsg implements IApolloActMsg {

                /**
                 * Constructs a new ApolloActMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IApolloActMsg);

                /** ApolloActMsg uint32ActionId. */
                public uint32ActionId: number;

                /** ApolloActMsg bytesActionName. */
                public bytesActionName: Uint8Array;

                /** ApolloActMsg bytesActionText. */
                public bytesActionText: Uint8Array;

                /** ApolloActMsg uint32Flag. */
                public uint32Flag: number;

                /** ApolloActMsg uint32PeerUin. */
                public uint32PeerUin: number;

                /** ApolloActMsg uint32SenderTs. */
                public uint32SenderTs: number;

                /** ApolloActMsg uint32PeerTs. */
                public uint32PeerTs: number;

                /** ApolloActMsg int32SenderStatus. */
                public int32SenderStatus: number;

                /** ApolloActMsg int32PeerStatus. */
                public int32PeerStatus: number;

                /** ApolloActMsg diytextId. */
                public diytextId: number;

                /** ApolloActMsg diytextContent. */
                public diytextContent: Uint8Array;

                /** ApolloActMsg inputText. */
                public inputText: Uint8Array;

                /** ApolloActMsg bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new ApolloActMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ApolloActMsg instance
                 */
                public static create(properties?: tencent.im.msg.IApolloActMsg): tencent.im.msg.ApolloActMsg;

                /**
                 * Encodes the specified ApolloActMsg message. Does not implicitly {@link tencent.im.msg.ApolloActMsg.verify|verify} messages.
                 * @param message ApolloActMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IApolloActMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ApolloActMsg message, length delimited. Does not implicitly {@link tencent.im.msg.ApolloActMsg.verify|verify} messages.
                 * @param message ApolloActMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IApolloActMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an ApolloActMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ApolloActMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.ApolloActMsg;

                /**
                 * Decodes an ApolloActMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ApolloActMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.ApolloActMsg;

                /**
                 * Verifies an ApolloActMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an ApolloActMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ApolloActMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.ApolloActMsg;

                /**
                 * Creates a plain object from an ApolloActMsg message. Also converts values to other types if specified.
                 * @param message ApolloActMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.ApolloActMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ApolloActMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ApolloActMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Text. */
            interface IText {

                /** Text str */
                str?: (Uint8Array|null);

                /** Text link */
                link?: (string|null);

                /** Text attr_6Buf */
                attr_6Buf?: (Uint8Array|null);

                /** Text attr_7Buf */
                attr_7Buf?: (Uint8Array|null);

                /** Text buf */
                buf?: (Uint8Array|null);

                /** Text bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents a Text. */
            class Text implements IText {

                /**
                 * Constructs a new Text.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IText);

                /** Text str. */
                public str: Uint8Array;

                /** Text link. */
                public link: string;

                /** Text attr_6Buf. */
                public attr_6Buf: Uint8Array;

                /** Text attr_7Buf. */
                public attr_7Buf: Uint8Array;

                /** Text buf. */
                public buf: Uint8Array;

                /** Text bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new Text instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Text instance
                 */
                public static create(properties?: tencent.im.msg.IText): tencent.im.msg.Text;

                /**
                 * Encodes the specified Text message. Does not implicitly {@link tencent.im.msg.Text.verify|verify} messages.
                 * @param message Text message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IText, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Text message, length delimited. Does not implicitly {@link tencent.im.msg.Text.verify|verify} messages.
                 * @param message Text message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IText, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Text message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Text
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.Text;

                /**
                 * Decodes a Text message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Text
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.Text;

                /**
                 * Verifies a Text message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Text message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Text
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.Text;

                /**
                 * Creates a plain object from a Text message. Also converts values to other types if specified.
                 * @param message Text
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.Text, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Text to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Text
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Face. */
            interface IFace {

                /** Face index */
                index?: (number|null);

                /** Face old */
                old?: (Uint8Array|null);

                /** Face buf */
                buf?: (Uint8Array|null);
            }

            /** Represents a Face. */
            class Face implements IFace {

                /**
                 * Constructs a new Face.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IFace);

                /** Face index. */
                public index: number;

                /** Face old. */
                public old: Uint8Array;

                /** Face buf. */
                public buf: Uint8Array;

                /**
                 * Creates a new Face instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Face instance
                 */
                public static create(properties?: tencent.im.msg.IFace): tencent.im.msg.Face;

                /**
                 * Encodes the specified Face message. Does not implicitly {@link tencent.im.msg.Face.verify|verify} messages.
                 * @param message Face message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IFace, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Face message, length delimited. Does not implicitly {@link tencent.im.msg.Face.verify|verify} messages.
                 * @param message Face message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IFace, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Face message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Face
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.Face;

                /**
                 * Decodes a Face message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Face
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.Face;

                /**
                 * Verifies a Face message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Face message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Face
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.Face;

                /**
                 * Creates a plain object from a Face message. Also converts values to other types if specified.
                 * @param message Face
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.Face, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Face to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Face
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CustomFace. */
            interface ICustomFace {

                /** CustomFace bytesGuid */
                bytesGuid?: (Uint8Array|null);

                /** CustomFace strFilePath */
                strFilePath?: (string|null);

                /** CustomFace strShortcut */
                strShortcut?: (string|null);

                /** CustomFace bytesBuffer */
                bytesBuffer?: (Uint8Array|null);

                /** CustomFace bytesFlag */
                bytesFlag?: (Uint8Array|null);

                /** CustomFace bytesOldData */
                bytesOldData?: (Uint8Array|null);

                /** CustomFace uint32FileId */
                uint32FileId?: (number|null);

                /** CustomFace uint32ServerIp */
                uint32ServerIp?: (number|null);

                /** CustomFace uint32ServerPort */
                uint32ServerPort?: (number|null);

                /** CustomFace uint32FileType */
                uint32FileType?: (number|null);

                /** CustomFace bytesSignature */
                bytesSignature?: (Uint8Array|null);

                /** CustomFace uint32Useful */
                uint32Useful?: (number|null);

                /** CustomFace bytesMd5 */
                bytesMd5?: (Uint8Array|null);

                /** CustomFace strThumbUrl */
                strThumbUrl?: (string|null);

                /** CustomFace strBigUrl */
                strBigUrl?: (string|null);

                /** CustomFace strOrigUrl */
                strOrigUrl?: (string|null);

                /** CustomFace bizType */
                bizType?: (number|null);

                /** CustomFace repeatIndex */
                repeatIndex?: (number|null);

                /** CustomFace repeatImage */
                repeatImage?: (number|null);

                /** CustomFace imageType */
                imageType?: (number|null);

                /** CustomFace index */
                index?: (number|null);

                /** CustomFace uint32Width */
                uint32Width?: (number|null);

                /** CustomFace uint32Height */
                uint32Height?: (number|null);

                /** CustomFace uint32Source */
                uint32Source?: (number|null);

                /** CustomFace uint32Size */
                uint32Size?: (number|null);

                /** CustomFace uint32Origin */
                uint32Origin?: (number|null);

                /** CustomFace uint32ThumbWidth */
                uint32ThumbWidth?: (number|null);

                /** CustomFace uint32ThumbHeight */
                uint32ThumbHeight?: (number|null);

                /** CustomFace uint32ShowLen */
                uint32ShowLen?: (number|null);

                /** CustomFace uint32DownloadLen */
                uint32DownloadLen?: (number|null);

                /** CustomFace str_400Url */
                str_400Url?: (string|null);

                /** CustomFace uint32_400Width */
                uint32_400Width?: (number|null);

                /** CustomFace uint32_400Height */
                uint32_400Height?: (number|null);

                /** CustomFace bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents a CustomFace. */
            class CustomFace implements ICustomFace {

                /**
                 * Constructs a new CustomFace.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ICustomFace);

                /** CustomFace bytesGuid. */
                public bytesGuid: Uint8Array;

                /** CustomFace strFilePath. */
                public strFilePath: string;

                /** CustomFace strShortcut. */
                public strShortcut: string;

                /** CustomFace bytesBuffer. */
                public bytesBuffer: Uint8Array;

                /** CustomFace bytesFlag. */
                public bytesFlag: Uint8Array;

                /** CustomFace bytesOldData. */
                public bytesOldData: Uint8Array;

                /** CustomFace uint32FileId. */
                public uint32FileId: number;

                /** CustomFace uint32ServerIp. */
                public uint32ServerIp: number;

                /** CustomFace uint32ServerPort. */
                public uint32ServerPort: number;

                /** CustomFace uint32FileType. */
                public uint32FileType: number;

                /** CustomFace bytesSignature. */
                public bytesSignature: Uint8Array;

                /** CustomFace uint32Useful. */
                public uint32Useful: number;

                /** CustomFace bytesMd5. */
                public bytesMd5: Uint8Array;

                /** CustomFace strThumbUrl. */
                public strThumbUrl: string;

                /** CustomFace strBigUrl. */
                public strBigUrl: string;

                /** CustomFace strOrigUrl. */
                public strOrigUrl: string;

                /** CustomFace bizType. */
                public bizType: number;

                /** CustomFace repeatIndex. */
                public repeatIndex: number;

                /** CustomFace repeatImage. */
                public repeatImage: number;

                /** CustomFace imageType. */
                public imageType: number;

                /** CustomFace index. */
                public index: number;

                /** CustomFace uint32Width. */
                public uint32Width: number;

                /** CustomFace uint32Height. */
                public uint32Height: number;

                /** CustomFace uint32Source. */
                public uint32Source: number;

                /** CustomFace uint32Size. */
                public uint32Size: number;

                /** CustomFace uint32Origin. */
                public uint32Origin: number;

                /** CustomFace uint32ThumbWidth. */
                public uint32ThumbWidth: number;

                /** CustomFace uint32ThumbHeight. */
                public uint32ThumbHeight: number;

                /** CustomFace uint32ShowLen. */
                public uint32ShowLen: number;

                /** CustomFace uint32DownloadLen. */
                public uint32DownloadLen: number;

                /** CustomFace str_400Url. */
                public str_400Url: string;

                /** CustomFace uint32_400Width. */
                public uint32_400Width: number;

                /** CustomFace uint32_400Height. */
                public uint32_400Height: number;

                /** CustomFace bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new CustomFace instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CustomFace instance
                 */
                public static create(properties?: tencent.im.msg.ICustomFace): tencent.im.msg.CustomFace;

                /**
                 * Encodes the specified CustomFace message. Does not implicitly {@link tencent.im.msg.CustomFace.verify|verify} messages.
                 * @param message CustomFace message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ICustomFace, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CustomFace message, length delimited. Does not implicitly {@link tencent.im.msg.CustomFace.verify|verify} messages.
                 * @param message CustomFace message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ICustomFace, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CustomFace message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CustomFace
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.CustomFace;

                /**
                 * Decodes a CustomFace message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CustomFace
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.CustomFace;

                /**
                 * Verifies a CustomFace message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CustomFace message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CustomFace
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.CustomFace;

                /**
                 * Creates a plain object from a CustomFace message. Also converts values to other types if specified.
                 * @param message CustomFace
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.CustomFace, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CustomFace to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CustomFace
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a MarketFace. */
            interface IMarketFace {

                /** MarketFace bytesFaceName */
                bytesFaceName?: (Uint8Array|null);

                /** MarketFace uint32ItemType */
                uint32ItemType?: (number|null);

                /** MarketFace uint32FaceInfo */
                uint32FaceInfo?: (number|null);

                /** MarketFace bytesFaceId */
                bytesFaceId?: (Uint8Array|null);

                /** MarketFace uint32TabId */
                uint32TabId?: (number|null);

                /** MarketFace uint32SubType */
                uint32SubType?: (number|null);

                /** MarketFace bytesKey */
                bytesKey?: (Uint8Array|null);

                /** MarketFace bytesParam */
                bytesParam?: (Uint8Array|null);

                /** MarketFace uint32MediaType */
                uint32MediaType?: (number|null);

                /** MarketFace uint32ImageWidth */
                uint32ImageWidth?: (number|null);

                /** MarketFace uint32ImageHeight */
                uint32ImageHeight?: (number|null);

                /** MarketFace bytesMobileparam */
                bytesMobileparam?: (Uint8Array|null);

                /** MarketFace bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents a MarketFace. */
            class MarketFace implements IMarketFace {

                /**
                 * Constructs a new MarketFace.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IMarketFace);

                /** MarketFace bytesFaceName. */
                public bytesFaceName: Uint8Array;

                /** MarketFace uint32ItemType. */
                public uint32ItemType: number;

                /** MarketFace uint32FaceInfo. */
                public uint32FaceInfo: number;

                /** MarketFace bytesFaceId. */
                public bytesFaceId: Uint8Array;

                /** MarketFace uint32TabId. */
                public uint32TabId: number;

                /** MarketFace uint32SubType. */
                public uint32SubType: number;

                /** MarketFace bytesKey. */
                public bytesKey: Uint8Array;

                /** MarketFace bytesParam. */
                public bytesParam: Uint8Array;

                /** MarketFace uint32MediaType. */
                public uint32MediaType: number;

                /** MarketFace uint32ImageWidth. */
                public uint32ImageWidth: number;

                /** MarketFace uint32ImageHeight. */
                public uint32ImageHeight: number;

                /** MarketFace bytesMobileparam. */
                public bytesMobileparam: Uint8Array;

                /** MarketFace bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new MarketFace instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns MarketFace instance
                 */
                public static create(properties?: tencent.im.msg.IMarketFace): tencent.im.msg.MarketFace;

                /**
                 * Encodes the specified MarketFace message. Does not implicitly {@link tencent.im.msg.MarketFace.verify|verify} messages.
                 * @param message MarketFace message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IMarketFace, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified MarketFace message, length delimited. Does not implicitly {@link tencent.im.msg.MarketFace.verify|verify} messages.
                 * @param message MarketFace message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IMarketFace, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a MarketFace message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns MarketFace
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.MarketFace;

                /**
                 * Decodes a MarketFace message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns MarketFace
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.MarketFace;

                /**
                 * Verifies a MarketFace message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a MarketFace message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns MarketFace
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.MarketFace;

                /**
                 * Creates a plain object from a MarketFace message. Also converts values to other types if specified.
                 * @param message MarketFace
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.MarketFace, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this MarketFace to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for MarketFace
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an OnlineImage. */
            interface IOnlineImage {

                /** OnlineImage guid */
                guid?: (Uint8Array|null);

                /** OnlineImage filePath */
                filePath?: (Uint8Array|null);

                /** OnlineImage oldVerSendFile */
                oldVerSendFile?: (Uint8Array|null);
            }

            /** Represents an OnlineImage. */
            class OnlineImage implements IOnlineImage {

                /**
                 * Constructs a new OnlineImage.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IOnlineImage);

                /** OnlineImage guid. */
                public guid: Uint8Array;

                /** OnlineImage filePath. */
                public filePath: Uint8Array;

                /** OnlineImage oldVerSendFile. */
                public oldVerSendFile: Uint8Array;

                /**
                 * Creates a new OnlineImage instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns OnlineImage instance
                 */
                public static create(properties?: tencent.im.msg.IOnlineImage): tencent.im.msg.OnlineImage;

                /**
                 * Encodes the specified OnlineImage message. Does not implicitly {@link tencent.im.msg.OnlineImage.verify|verify} messages.
                 * @param message OnlineImage message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IOnlineImage, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified OnlineImage message, length delimited. Does not implicitly {@link tencent.im.msg.OnlineImage.verify|verify} messages.
                 * @param message OnlineImage message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IOnlineImage, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an OnlineImage message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns OnlineImage
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.OnlineImage;

                /**
                 * Decodes an OnlineImage message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns OnlineImage
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.OnlineImage;

                /**
                 * Verifies an OnlineImage message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an OnlineImage message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns OnlineImage
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.OnlineImage;

                /**
                 * Creates a plain object from an OnlineImage message. Also converts values to other types if specified.
                 * @param message OnlineImage
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.OnlineImage, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this OnlineImage to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for OnlineImage
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a NotOnlineImage. */
            interface INotOnlineImage {

                /** NotOnlineImage filePath */
                filePath?: (Uint8Array|null);

                /** NotOnlineImage fileLen */
                fileLen?: (number|null);

                /** NotOnlineImage downloadPath */
                downloadPath?: (Uint8Array|null);

                /** NotOnlineImage oldVerSendFile */
                oldVerSendFile?: (Uint8Array|null);

                /** NotOnlineImage imgType */
                imgType?: (number|null);

                /** NotOnlineImage previewsImage */
                previewsImage?: (Uint8Array|null);

                /** NotOnlineImage picMd5 */
                picMd5?: (Uint8Array|null);

                /** NotOnlineImage picHeight */
                picHeight?: (number|null);

                /** NotOnlineImage picWidth */
                picWidth?: (number|null);

                /** NotOnlineImage resId */
                resId?: (Uint8Array|null);

                /** NotOnlineImage flag */
                flag?: (Uint8Array|null);

                /** NotOnlineImage strThumbUrl */
                strThumbUrl?: (string|null);

                /** NotOnlineImage original */
                original?: (number|null);

                /** NotOnlineImage strBigUrl */
                strBigUrl?: (string|null);

                /** NotOnlineImage strOrigUrl */
                strOrigUrl?: (string|null);

                /** NotOnlineImage bizType */
                bizType?: (number|null);

                /** NotOnlineImage result */
                result?: (number|null);

                /** NotOnlineImage index */
                index?: (number|null);

                /** NotOnlineImage opFaceBuf */
                opFaceBuf?: (Uint8Array|null);

                /** NotOnlineImage oldPicMd5 */
                oldPicMd5?: (boolean|null);

                /** NotOnlineImage uint32ThumbWidth */
                uint32ThumbWidth?: (number|null);

                /** NotOnlineImage uint32ThumbHeight */
                uint32ThumbHeight?: (number|null);

                /** NotOnlineImage uint32FileId */
                uint32FileId?: (number|null);

                /** NotOnlineImage uint32ShowLen */
                uint32ShowLen?: (number|null);

                /** NotOnlineImage uint32DownloadLen */
                uint32DownloadLen?: (number|null);

                /** NotOnlineImage str_400Url */
                str_400Url?: (string|null);

                /** NotOnlineImage uint32_400Width */
                uint32_400Width?: (number|null);

                /** NotOnlineImage uint32_400Height */
                uint32_400Height?: (number|null);

                /** NotOnlineImage bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents a NotOnlineImage. */
            class NotOnlineImage implements INotOnlineImage {

                /**
                 * Constructs a new NotOnlineImage.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.INotOnlineImage);

                /** NotOnlineImage filePath. */
                public filePath: Uint8Array;

                /** NotOnlineImage fileLen. */
                public fileLen: number;

                /** NotOnlineImage downloadPath. */
                public downloadPath: Uint8Array;

                /** NotOnlineImage oldVerSendFile. */
                public oldVerSendFile: Uint8Array;

                /** NotOnlineImage imgType. */
                public imgType: number;

                /** NotOnlineImage previewsImage. */
                public previewsImage: Uint8Array;

                /** NotOnlineImage picMd5. */
                public picMd5: Uint8Array;

                /** NotOnlineImage picHeight. */
                public picHeight: number;

                /** NotOnlineImage picWidth. */
                public picWidth: number;

                /** NotOnlineImage resId. */
                public resId: Uint8Array;

                /** NotOnlineImage flag. */
                public flag: Uint8Array;

                /** NotOnlineImage strThumbUrl. */
                public strThumbUrl: string;

                /** NotOnlineImage original. */
                public original: number;

                /** NotOnlineImage strBigUrl. */
                public strBigUrl: string;

                /** NotOnlineImage strOrigUrl. */
                public strOrigUrl: string;

                /** NotOnlineImage bizType. */
                public bizType: number;

                /** NotOnlineImage result. */
                public result: number;

                /** NotOnlineImage index. */
                public index: number;

                /** NotOnlineImage opFaceBuf. */
                public opFaceBuf: Uint8Array;

                /** NotOnlineImage oldPicMd5. */
                public oldPicMd5: boolean;

                /** NotOnlineImage uint32ThumbWidth. */
                public uint32ThumbWidth: number;

                /** NotOnlineImage uint32ThumbHeight. */
                public uint32ThumbHeight: number;

                /** NotOnlineImage uint32FileId. */
                public uint32FileId: number;

                /** NotOnlineImage uint32ShowLen. */
                public uint32ShowLen: number;

                /** NotOnlineImage uint32DownloadLen. */
                public uint32DownloadLen: number;

                /** NotOnlineImage str_400Url. */
                public str_400Url: string;

                /** NotOnlineImage uint32_400Width. */
                public uint32_400Width: number;

                /** NotOnlineImage uint32_400Height. */
                public uint32_400Height: number;

                /** NotOnlineImage bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new NotOnlineImage instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns NotOnlineImage instance
                 */
                public static create(properties?: tencent.im.msg.INotOnlineImage): tencent.im.msg.NotOnlineImage;

                /**
                 * Encodes the specified NotOnlineImage message. Does not implicitly {@link tencent.im.msg.NotOnlineImage.verify|verify} messages.
                 * @param message NotOnlineImage message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.INotOnlineImage, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified NotOnlineImage message, length delimited. Does not implicitly {@link tencent.im.msg.NotOnlineImage.verify|verify} messages.
                 * @param message NotOnlineImage message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.INotOnlineImage, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a NotOnlineImage message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns NotOnlineImage
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.NotOnlineImage;

                /**
                 * Decodes a NotOnlineImage message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns NotOnlineImage
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.NotOnlineImage;

                /**
                 * Verifies a NotOnlineImage message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a NotOnlineImage message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns NotOnlineImage
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.NotOnlineImage;

                /**
                 * Creates a plain object from a NotOnlineImage message. Also converts values to other types if specified.
                 * @param message NotOnlineImage
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.NotOnlineImage, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this NotOnlineImage to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for NotOnlineImage
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a TransElem. */
            interface ITransElem {

                /** TransElem elemType */
                elemType?: (number|null);

                /** TransElem elemValue */
                elemValue?: (Uint8Array|null);
            }

            /** Represents a TransElem. */
            class TransElem implements ITransElem {

                /**
                 * Constructs a new TransElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ITransElem);

                /** TransElem elemType. */
                public elemType: number;

                /** TransElem elemValue. */
                public elemValue: Uint8Array;

                /**
                 * Creates a new TransElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns TransElem instance
                 */
                public static create(properties?: tencent.im.msg.ITransElem): tencent.im.msg.TransElem;

                /**
                 * Encodes the specified TransElem message. Does not implicitly {@link tencent.im.msg.TransElem.verify|verify} messages.
                 * @param message TransElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ITransElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified TransElem message, length delimited. Does not implicitly {@link tencent.im.msg.TransElem.verify|verify} messages.
                 * @param message TransElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ITransElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a TransElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns TransElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.TransElem;

                /**
                 * Decodes a TransElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns TransElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.TransElem;

                /**
                 * Verifies a TransElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a TransElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns TransElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.TransElem;

                /**
                 * Creates a plain object from a TransElem message. Also converts values to other types if specified.
                 * @param message TransElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.TransElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this TransElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for TransElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a NotOnlineFile. */
            interface INotOnlineFile {

                /** NotOnlineFile uint32FileType */
                uint32FileType?: (number|null);

                /** NotOnlineFile bytesSig */
                bytesSig?: (Uint8Array|null);

                /** NotOnlineFile bytesFileUuid */
                bytesFileUuid?: (Uint8Array|null);

                /** NotOnlineFile bytesFileMd5 */
                bytesFileMd5?: (Uint8Array|null);

                /** NotOnlineFile bytesFileName */
                bytesFileName?: (Uint8Array|null);

                /** NotOnlineFile uint64FileSize */
                uint64FileSize?: (number|Long|null);

                /** NotOnlineFile bytesNote */
                bytesNote?: (Uint8Array|null);

                /** NotOnlineFile uint32Reserved */
                uint32Reserved?: (number|null);

                /** NotOnlineFile uint32Subcmd */
                uint32Subcmd?: (number|null);

                /** NotOnlineFile uint32MicroCloud */
                uint32MicroCloud?: (number|null);

                /** NotOnlineFile rptBytesFileUrls */
                rptBytesFileUrls?: (Uint8Array[]|null);

                /** NotOnlineFile uint32DownloadFlag */
                uint32DownloadFlag?: (number|null);

                /** NotOnlineFile uint32DangerEvel */
                uint32DangerEvel?: (number|null);

                /** NotOnlineFile uint32LifeTime */
                uint32LifeTime?: (number|null);

                /** NotOnlineFile uint32UploadTime */
                uint32UploadTime?: (number|null);

                /** NotOnlineFile uint32AbsFileType */
                uint32AbsFileType?: (number|null);

                /** NotOnlineFile uint32ClientType */
                uint32ClientType?: (number|null);

                /** NotOnlineFile uint32ExpireTime */
                uint32ExpireTime?: (number|null);

                /** NotOnlineFile bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);

                /** NotOnlineFile strFileidcrcMedia */
                strFileidcrcMedia?: (string|null);
            }

            /** Represents a NotOnlineFile. */
            class NotOnlineFile implements INotOnlineFile {

                /**
                 * Constructs a new NotOnlineFile.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.INotOnlineFile);

                /** NotOnlineFile uint32FileType. */
                public uint32FileType: number;

                /** NotOnlineFile bytesSig. */
                public bytesSig: Uint8Array;

                /** NotOnlineFile bytesFileUuid. */
                public bytesFileUuid: Uint8Array;

                /** NotOnlineFile bytesFileMd5. */
                public bytesFileMd5: Uint8Array;

                /** NotOnlineFile bytesFileName. */
                public bytesFileName: Uint8Array;

                /** NotOnlineFile uint64FileSize. */
                public uint64FileSize: (number|Long);

                /** NotOnlineFile bytesNote. */
                public bytesNote: Uint8Array;

                /** NotOnlineFile uint32Reserved. */
                public uint32Reserved: number;

                /** NotOnlineFile uint32Subcmd. */
                public uint32Subcmd: number;

                /** NotOnlineFile uint32MicroCloud. */
                public uint32MicroCloud: number;

                /** NotOnlineFile rptBytesFileUrls. */
                public rptBytesFileUrls: Uint8Array[];

                /** NotOnlineFile uint32DownloadFlag. */
                public uint32DownloadFlag: number;

                /** NotOnlineFile uint32DangerEvel. */
                public uint32DangerEvel: number;

                /** NotOnlineFile uint32LifeTime. */
                public uint32LifeTime: number;

                /** NotOnlineFile uint32UploadTime. */
                public uint32UploadTime: number;

                /** NotOnlineFile uint32AbsFileType. */
                public uint32AbsFileType: number;

                /** NotOnlineFile uint32ClientType. */
                public uint32ClientType: number;

                /** NotOnlineFile uint32ExpireTime. */
                public uint32ExpireTime: number;

                /** NotOnlineFile bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /** NotOnlineFile strFileidcrcMedia. */
                public strFileidcrcMedia: string;

                /**
                 * Creates a new NotOnlineFile instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns NotOnlineFile instance
                 */
                public static create(properties?: tencent.im.msg.INotOnlineFile): tencent.im.msg.NotOnlineFile;

                /**
                 * Encodes the specified NotOnlineFile message. Does not implicitly {@link tencent.im.msg.NotOnlineFile.verify|verify} messages.
                 * @param message NotOnlineFile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.INotOnlineFile, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified NotOnlineFile message, length delimited. Does not implicitly {@link tencent.im.msg.NotOnlineFile.verify|verify} messages.
                 * @param message NotOnlineFile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.INotOnlineFile, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a NotOnlineFile message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns NotOnlineFile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.NotOnlineFile;

                /**
                 * Decodes a NotOnlineFile message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns NotOnlineFile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.NotOnlineFile;

                /**
                 * Verifies a NotOnlineFile message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a NotOnlineFile message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns NotOnlineFile
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.NotOnlineFile;

                /**
                 * Creates a plain object from a NotOnlineFile message. Also converts values to other types if specified.
                 * @param message NotOnlineFile
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.NotOnlineFile, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this NotOnlineFile to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for NotOnlineFile
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a Ptt. */
            interface IPtt {

                /** Ptt uint32FileType */
                uint32FileType?: (number|null);

                /** Ptt uint64SrcUin */
                uint64SrcUin?: (number|Long|null);

                /** Ptt bytesFileUuid */
                bytesFileUuid?: (Uint8Array|null);

                /** Ptt bytesFileMd5 */
                bytesFileMd5?: (Uint8Array|null);

                /** Ptt bytesFileName */
                bytesFileName?: (Uint8Array|null);

                /** Ptt uint32FileSize */
                uint32FileSize?: (number|null);

                /** Ptt bytesReserve */
                bytesReserve?: (Uint8Array|null);

                /** Ptt uint32FileId */
                uint32FileId?: (number|null);

                /** Ptt uint32ServerIp */
                uint32ServerIp?: (number|null);

                /** Ptt uint32ServerPort */
                uint32ServerPort?: (number|null);

                /** Ptt boolValid */
                boolValid?: (boolean|null);

                /** Ptt bytesSignature */
                bytesSignature?: (Uint8Array|null);

                /** Ptt bytesShortcut */
                bytesShortcut?: (Uint8Array|null);

                /** Ptt bytesFileKey */
                bytesFileKey?: (Uint8Array|null);

                /** Ptt uint32MagicPttIndex */
                uint32MagicPttIndex?: (number|null);

                /** Ptt uint32VoiceSwitch */
                uint32VoiceSwitch?: (number|null);

                /** Ptt bytesPttUrl */
                bytesPttUrl?: (Uint8Array|null);

                /** Ptt bytesGroupFileKey */
                bytesGroupFileKey?: (Uint8Array|null);

                /** Ptt uint32Time */
                uint32Time?: (number|null);

                /** Ptt bytesDownPara */
                bytesDownPara?: (Uint8Array|null);

                /** Ptt uint32Format */
                uint32Format?: (number|null);

                /** Ptt bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);

                /** Ptt rptBytesPttUrls */
                rptBytesPttUrls?: (Uint8Array[]|null);

                /** Ptt uint32DownloadFlag */
                uint32DownloadFlag?: (number|null);
            }

            /** Represents a Ptt. */
            class Ptt implements IPtt {

                /**
                 * Constructs a new Ptt.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IPtt);

                /** Ptt uint32FileType. */
                public uint32FileType: number;

                /** Ptt uint64SrcUin. */
                public uint64SrcUin: (number|Long);

                /** Ptt bytesFileUuid. */
                public bytesFileUuid: Uint8Array;

                /** Ptt bytesFileMd5. */
                public bytesFileMd5: Uint8Array;

                /** Ptt bytesFileName. */
                public bytesFileName: Uint8Array;

                /** Ptt uint32FileSize. */
                public uint32FileSize: number;

                /** Ptt bytesReserve. */
                public bytesReserve: Uint8Array;

                /** Ptt uint32FileId. */
                public uint32FileId: number;

                /** Ptt uint32ServerIp. */
                public uint32ServerIp: number;

                /** Ptt uint32ServerPort. */
                public uint32ServerPort: number;

                /** Ptt boolValid. */
                public boolValid: boolean;

                /** Ptt bytesSignature. */
                public bytesSignature: Uint8Array;

                /** Ptt bytesShortcut. */
                public bytesShortcut: Uint8Array;

                /** Ptt bytesFileKey. */
                public bytesFileKey: Uint8Array;

                /** Ptt uint32MagicPttIndex. */
                public uint32MagicPttIndex: number;

                /** Ptt uint32VoiceSwitch. */
                public uint32VoiceSwitch: number;

                /** Ptt bytesPttUrl. */
                public bytesPttUrl: Uint8Array;

                /** Ptt bytesGroupFileKey. */
                public bytesGroupFileKey: Uint8Array;

                /** Ptt uint32Time. */
                public uint32Time: number;

                /** Ptt bytesDownPara. */
                public bytesDownPara: Uint8Array;

                /** Ptt uint32Format. */
                public uint32Format: number;

                /** Ptt bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /** Ptt rptBytesPttUrls. */
                public rptBytesPttUrls: Uint8Array[];

                /** Ptt uint32DownloadFlag. */
                public uint32DownloadFlag: number;

                /**
                 * Creates a new Ptt instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Ptt instance
                 */
                public static create(properties?: tencent.im.msg.IPtt): tencent.im.msg.Ptt;

                /**
                 * Encodes the specified Ptt message. Does not implicitly {@link tencent.im.msg.Ptt.verify|verify} messages.
                 * @param message Ptt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IPtt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Ptt message, length delimited. Does not implicitly {@link tencent.im.msg.Ptt.verify|verify} messages.
                 * @param message Ptt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IPtt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Ptt message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Ptt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.Ptt;

                /**
                 * Decodes a Ptt message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Ptt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.Ptt;

                /**
                 * Verifies a Ptt message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Ptt message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Ptt
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.Ptt;

                /**
                 * Creates a plain object from a Ptt message. Also converts values to other types if specified.
                 * @param message Ptt
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.Ptt, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Ptt to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Ptt
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a VideoFile. */
            interface IVideoFile {

                /** VideoFile bytesFileUuid */
                bytesFileUuid?: (Uint8Array|null);

                /** VideoFile bytesFileMd5 */
                bytesFileMd5?: (Uint8Array|null);

                /** VideoFile bytesFileName */
                bytesFileName?: (Uint8Array|null);

                /** VideoFile uint32FileFormat */
                uint32FileFormat?: (number|null);

                /** VideoFile uint32FileTime */
                uint32FileTime?: (number|null);

                /** VideoFile uint32FileSize */
                uint32FileSize?: (number|null);

                /** VideoFile uint32ThumbWidth */
                uint32ThumbWidth?: (number|null);

                /** VideoFile uint32ThumbHeight */
                uint32ThumbHeight?: (number|null);

                /** VideoFile bytesThumbFileMd5 */
                bytesThumbFileMd5?: (Uint8Array|null);

                /** VideoFile bytesSource */
                bytesSource?: (Uint8Array|null);

                /** VideoFile uint32ThumbFileSize */
                uint32ThumbFileSize?: (number|null);

                /** VideoFile uint32BusiType */
                uint32BusiType?: (number|null);

                /** VideoFile uint32FromChatType */
                uint32FromChatType?: (number|null);

                /** VideoFile uint32ToChatType */
                uint32ToChatType?: (number|null);

                /** VideoFile boolSupportProgressive */
                boolSupportProgressive?: (boolean|null);

                /** VideoFile uint32FileWidth */
                uint32FileWidth?: (number|null);

                /** VideoFile uint32FileHeight */
                uint32FileHeight?: (number|null);

                /** VideoFile uint32SubBusiType */
                uint32SubBusiType?: (number|null);

                /** VideoFile uint32VideoAttr */
                uint32VideoAttr?: (number|null);

                /** VideoFile rptBytesThumbFileUrls */
                rptBytesThumbFileUrls?: (Uint8Array[]|null);

                /** VideoFile rptBytesVideoFileUrls */
                rptBytesVideoFileUrls?: (Uint8Array[]|null);

                /** VideoFile uint32ThumbDownloadFlag */
                uint32ThumbDownloadFlag?: (number|null);

                /** VideoFile uint32VideoDownloadFlag */
                uint32VideoDownloadFlag?: (number|null);

                /** VideoFile bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents a VideoFile. */
            class VideoFile implements IVideoFile {

                /**
                 * Constructs a new VideoFile.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IVideoFile);

                /** VideoFile bytesFileUuid. */
                public bytesFileUuid: Uint8Array;

                /** VideoFile bytesFileMd5. */
                public bytesFileMd5: Uint8Array;

                /** VideoFile bytesFileName. */
                public bytesFileName: Uint8Array;

                /** VideoFile uint32FileFormat. */
                public uint32FileFormat: number;

                /** VideoFile uint32FileTime. */
                public uint32FileTime: number;

                /** VideoFile uint32FileSize. */
                public uint32FileSize: number;

                /** VideoFile uint32ThumbWidth. */
                public uint32ThumbWidth: number;

                /** VideoFile uint32ThumbHeight. */
                public uint32ThumbHeight: number;

                /** VideoFile bytesThumbFileMd5. */
                public bytesThumbFileMd5: Uint8Array;

                /** VideoFile bytesSource. */
                public bytesSource: Uint8Array;

                /** VideoFile uint32ThumbFileSize. */
                public uint32ThumbFileSize: number;

                /** VideoFile uint32BusiType. */
                public uint32BusiType: number;

                /** VideoFile uint32FromChatType. */
                public uint32FromChatType: number;

                /** VideoFile uint32ToChatType. */
                public uint32ToChatType: number;

                /** VideoFile boolSupportProgressive. */
                public boolSupportProgressive: boolean;

                /** VideoFile uint32FileWidth. */
                public uint32FileWidth: number;

                /** VideoFile uint32FileHeight. */
                public uint32FileHeight: number;

                /** VideoFile uint32SubBusiType. */
                public uint32SubBusiType: number;

                /** VideoFile uint32VideoAttr. */
                public uint32VideoAttr: number;

                /** VideoFile rptBytesThumbFileUrls. */
                public rptBytesThumbFileUrls: Uint8Array[];

                /** VideoFile rptBytesVideoFileUrls. */
                public rptBytesVideoFileUrls: Uint8Array[];

                /** VideoFile uint32ThumbDownloadFlag. */
                public uint32ThumbDownloadFlag: number;

                /** VideoFile uint32VideoDownloadFlag. */
                public uint32VideoDownloadFlag: number;

                /** VideoFile bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new VideoFile instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns VideoFile instance
                 */
                public static create(properties?: tencent.im.msg.IVideoFile): tencent.im.msg.VideoFile;

                /**
                 * Encodes the specified VideoFile message. Does not implicitly {@link tencent.im.msg.VideoFile.verify|verify} messages.
                 * @param message VideoFile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IVideoFile, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified VideoFile message, length delimited. Does not implicitly {@link tencent.im.msg.VideoFile.verify|verify} messages.
                 * @param message VideoFile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IVideoFile, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a VideoFile message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns VideoFile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.VideoFile;

                /**
                 * Decodes a VideoFile message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns VideoFile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.VideoFile;

                /**
                 * Verifies a VideoFile message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a VideoFile message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns VideoFile
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.VideoFile;

                /**
                 * Creates a plain object from a VideoFile message. Also converts values to other types if specified.
                 * @param message VideoFile
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.VideoFile, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this VideoFile to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for VideoFile
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an ElemFlags. */
            interface IElemFlags {

                /** ElemFlags bytesFlags1 */
                bytesFlags1?: (Uint8Array|null);

                /** ElemFlags bytesBusinessData */
                bytesBusinessData?: (Uint8Array|null);
            }

            /** Represents an ElemFlags. */
            class ElemFlags implements IElemFlags {

                /**
                 * Constructs a new ElemFlags.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IElemFlags);

                /** ElemFlags bytesFlags1. */
                public bytesFlags1: Uint8Array;

                /** ElemFlags bytesBusinessData. */
                public bytesBusinessData: Uint8Array;

                /**
                 * Creates a new ElemFlags instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ElemFlags instance
                 */
                public static create(properties?: tencent.im.msg.IElemFlags): tencent.im.msg.ElemFlags;

                /**
                 * Encodes the specified ElemFlags message. Does not implicitly {@link tencent.im.msg.ElemFlags.verify|verify} messages.
                 * @param message ElemFlags message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IElemFlags, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ElemFlags message, length delimited. Does not implicitly {@link tencent.im.msg.ElemFlags.verify|verify} messages.
                 * @param message ElemFlags message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IElemFlags, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an ElemFlags message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ElemFlags
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.ElemFlags;

                /**
                 * Decodes an ElemFlags message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ElemFlags
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.ElemFlags;

                /**
                 * Verifies an ElemFlags message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an ElemFlags message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ElemFlags
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.ElemFlags;

                /**
                 * Creates a plain object from an ElemFlags message. Also converts values to other types if specified.
                 * @param message ElemFlags
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.ElemFlags, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ElemFlags to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ElemFlags
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an ElemFlags2. */
            interface IElemFlags2 {

                /** ElemFlags2 uint32ColorTextId */
                uint32ColorTextId?: (number|null);

                /** ElemFlags2 uint64MsgId */
                uint64MsgId?: (number|Long|null);

                /** ElemFlags2 uint32WhisperSessionId */
                uint32WhisperSessionId?: (number|null);

                /** ElemFlags2 uint32PttChangeBit */
                uint32PttChangeBit?: (number|null);

                /** ElemFlags2 uint32VipStatus */
                uint32VipStatus?: (number|null);

                /** ElemFlags2 uint32CompatibleId */
                uint32CompatibleId?: (number|null);

                /** ElemFlags2 rptInsts */
                rptInsts?: (tencent.im.msg.ElemFlags2.IInst[]|null);

                /** ElemFlags2 uint32MsgRptCnt */
                uint32MsgRptCnt?: (number|null);

                /** ElemFlags2 srcInst */
                srcInst?: (tencent.im.msg.ElemFlags2.IInst|null);

                /** ElemFlags2 uint32Longtitude */
                uint32Longtitude?: (number|null);

                /** ElemFlags2 uint32Latitude */
                uint32Latitude?: (number|null);

                /** ElemFlags2 uint32CustomFont */
                uint32CustomFont?: (number|null);

                /** ElemFlags2 pcSupportDef */
                pcSupportDef?: (tencent.im.msg.IPcSupportDef|null);

                /** ElemFlags2 uint32CrmFlags */
                uint32CrmFlags?: (number|null);
            }

            /** Represents an ElemFlags2. */
            class ElemFlags2 implements IElemFlags2 {

                /**
                 * Constructs a new ElemFlags2.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IElemFlags2);

                /** ElemFlags2 uint32ColorTextId. */
                public uint32ColorTextId: number;

                /** ElemFlags2 uint64MsgId. */
                public uint64MsgId: (number|Long);

                /** ElemFlags2 uint32WhisperSessionId. */
                public uint32WhisperSessionId: number;

                /** ElemFlags2 uint32PttChangeBit. */
                public uint32PttChangeBit: number;

                /** ElemFlags2 uint32VipStatus. */
                public uint32VipStatus: number;

                /** ElemFlags2 uint32CompatibleId. */
                public uint32CompatibleId: number;

                /** ElemFlags2 rptInsts. */
                public rptInsts: tencent.im.msg.ElemFlags2.IInst[];

                /** ElemFlags2 uint32MsgRptCnt. */
                public uint32MsgRptCnt: number;

                /** ElemFlags2 srcInst. */
                public srcInst?: (tencent.im.msg.ElemFlags2.IInst|null);

                /** ElemFlags2 uint32Longtitude. */
                public uint32Longtitude: number;

                /** ElemFlags2 uint32Latitude. */
                public uint32Latitude: number;

                /** ElemFlags2 uint32CustomFont. */
                public uint32CustomFont: number;

                /** ElemFlags2 pcSupportDef. */
                public pcSupportDef?: (tencent.im.msg.IPcSupportDef|null);

                /** ElemFlags2 uint32CrmFlags. */
                public uint32CrmFlags: number;

                /**
                 * Creates a new ElemFlags2 instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ElemFlags2 instance
                 */
                public static create(properties?: tencent.im.msg.IElemFlags2): tencent.im.msg.ElemFlags2;

                /**
                 * Encodes the specified ElemFlags2 message. Does not implicitly {@link tencent.im.msg.ElemFlags2.verify|verify} messages.
                 * @param message ElemFlags2 message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IElemFlags2, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ElemFlags2 message, length delimited. Does not implicitly {@link tencent.im.msg.ElemFlags2.verify|verify} messages.
                 * @param message ElemFlags2 message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IElemFlags2, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an ElemFlags2 message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ElemFlags2
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.ElemFlags2;

                /**
                 * Decodes an ElemFlags2 message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ElemFlags2
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.ElemFlags2;

                /**
                 * Verifies an ElemFlags2 message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an ElemFlags2 message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ElemFlags2
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.ElemFlags2;

                /**
                 * Creates a plain object from an ElemFlags2 message. Also converts values to other types if specified.
                 * @param message ElemFlags2
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.ElemFlags2, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ElemFlags2 to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ElemFlags2
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace ElemFlags2 {

                /** Properties of an Inst. */
                interface IInst {

                    /** Inst uint32AppId */
                    uint32AppId?: (number|null);

                    /** Inst uint32InstId */
                    uint32InstId?: (number|null);
                }

                /** Represents an Inst. */
                class Inst implements IInst {

                    /**
                     * Constructs a new Inst.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: tencent.im.msg.ElemFlags2.IInst);

                    /** Inst uint32AppId. */
                    public uint32AppId: number;

                    /** Inst uint32InstId. */
                    public uint32InstId: number;

                    /**
                     * Creates a new Inst instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns Inst instance
                     */
                    public static create(properties?: tencent.im.msg.ElemFlags2.IInst): tencent.im.msg.ElemFlags2.Inst;

                    /**
                     * Encodes the specified Inst message. Does not implicitly {@link tencent.im.msg.ElemFlags2.Inst.verify|verify} messages.
                     * @param message Inst message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: tencent.im.msg.ElemFlags2.IInst, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified Inst message, length delimited. Does not implicitly {@link tencent.im.msg.ElemFlags2.Inst.verify|verify} messages.
                     * @param message Inst message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: tencent.im.msg.ElemFlags2.IInst, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes an Inst message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns Inst
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.ElemFlags2.Inst;

                    /**
                     * Decodes an Inst message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns Inst
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.ElemFlags2.Inst;

                    /**
                     * Verifies an Inst message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates an Inst message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Inst
                     */
                    public static fromObject(object: { [k: string]: any }): tencent.im.msg.ElemFlags2.Inst;

                    /**
                     * Creates a plain object from an Inst message. Also converts values to other types if specified.
                     * @param message Inst
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: tencent.im.msg.ElemFlags2.Inst, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Inst to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for Inst
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }
            }

            /** Properties of a PcSupportDef. */
            interface IPcSupportDef {

                /** PcSupportDef uint32PcPtlBegin */
                uint32PcPtlBegin?: (number|null);

                /** PcSupportDef uint32PcPtlEnd */
                uint32PcPtlEnd?: (number|null);

                /** PcSupportDef uint32MacPtlBegin */
                uint32MacPtlBegin?: (number|null);

                /** PcSupportDef uint32MacPtlEnd */
                uint32MacPtlEnd?: (number|null);

                /** PcSupportDef rptPtlsSupport */
                rptPtlsSupport?: (number[]|null);

                /** PcSupportDef rptPtlsNotSupport */
                rptPtlsNotSupport?: (number[]|null);
            }

            /** Represents a PcSupportDef. */
            class PcSupportDef implements IPcSupportDef {

                /**
                 * Constructs a new PcSupportDef.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IPcSupportDef);

                /** PcSupportDef uint32PcPtlBegin. */
                public uint32PcPtlBegin: number;

                /** PcSupportDef uint32PcPtlEnd. */
                public uint32PcPtlEnd: number;

                /** PcSupportDef uint32MacPtlBegin. */
                public uint32MacPtlBegin: number;

                /** PcSupportDef uint32MacPtlEnd. */
                public uint32MacPtlEnd: number;

                /** PcSupportDef rptPtlsSupport. */
                public rptPtlsSupport: number[];

                /** PcSupportDef rptPtlsNotSupport. */
                public rptPtlsNotSupport: number[];

                /**
                 * Creates a new PcSupportDef instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns PcSupportDef instance
                 */
                public static create(properties?: tencent.im.msg.IPcSupportDef): tencent.im.msg.PcSupportDef;

                /**
                 * Encodes the specified PcSupportDef message. Does not implicitly {@link tencent.im.msg.PcSupportDef.verify|verify} messages.
                 * @param message PcSupportDef message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IPcSupportDef, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified PcSupportDef message, length delimited. Does not implicitly {@link tencent.im.msg.PcSupportDef.verify|verify} messages.
                 * @param message PcSupportDef message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IPcSupportDef, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a PcSupportDef message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns PcSupportDef
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.PcSupportDef;

                /**
                 * Decodes a PcSupportDef message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns PcSupportDef
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.PcSupportDef;

                /**
                 * Verifies a PcSupportDef message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a PcSupportDef message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns PcSupportDef
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.PcSupportDef;

                /**
                 * Creates a plain object from a PcSupportDef message. Also converts values to other types if specified.
                 * @param message PcSupportDef
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.PcSupportDef, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this PcSupportDef to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for PcSupportDef
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an ExtraInfo. */
            interface IExtraInfo {

                /** ExtraInfo bytesNick */
                bytesNick?: (Uint8Array|null);

                /** ExtraInfo bytesGroupCard */
                bytesGroupCard?: (Uint8Array|null);

                /** ExtraInfo uint32Level */
                uint32Level?: (number|null);

                /** ExtraInfo uint32Flags */
                uint32Flags?: (number|null);

                /** ExtraInfo uint32GroupMask */
                uint32GroupMask?: (number|null);

                /** ExtraInfo uint32MsgTailId */
                uint32MsgTailId?: (number|null);

                /** ExtraInfo bytesSenderTitle */
                bytesSenderTitle?: (Uint8Array|null);

                /** ExtraInfo bytesApnsTips */
                bytesApnsTips?: (Uint8Array|null);

                /** ExtraInfo uint64Uin */
                uint64Uin?: (number|Long|null);

                /** ExtraInfo uint32MsgStateFlag */
                uint32MsgStateFlag?: (number|null);

                /** ExtraInfo uint32ApnsSoundType */
                uint32ApnsSoundType?: (number|null);

                /** ExtraInfo uint32NewGroupFlag */
                uint32NewGroupFlag?: (number|null);
            }

            /** Represents an ExtraInfo. */
            class ExtraInfo implements IExtraInfo {

                /**
                 * Constructs a new ExtraInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IExtraInfo);

                /** ExtraInfo bytesNick. */
                public bytesNick: Uint8Array;

                /** ExtraInfo bytesGroupCard. */
                public bytesGroupCard: Uint8Array;

                /** ExtraInfo uint32Level. */
                public uint32Level: number;

                /** ExtraInfo uint32Flags. */
                public uint32Flags: number;

                /** ExtraInfo uint32GroupMask. */
                public uint32GroupMask: number;

                /** ExtraInfo uint32MsgTailId. */
                public uint32MsgTailId: number;

                /** ExtraInfo bytesSenderTitle. */
                public bytesSenderTitle: Uint8Array;

                /** ExtraInfo bytesApnsTips. */
                public bytesApnsTips: Uint8Array;

                /** ExtraInfo uint64Uin. */
                public uint64Uin: (number|Long);

                /** ExtraInfo uint32MsgStateFlag. */
                public uint32MsgStateFlag: number;

                /** ExtraInfo uint32ApnsSoundType. */
                public uint32ApnsSoundType: number;

                /** ExtraInfo uint32NewGroupFlag. */
                public uint32NewGroupFlag: number;

                /**
                 * Creates a new ExtraInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ExtraInfo instance
                 */
                public static create(properties?: tencent.im.msg.IExtraInfo): tencent.im.msg.ExtraInfo;

                /**
                 * Encodes the specified ExtraInfo message. Does not implicitly {@link tencent.im.msg.ExtraInfo.verify|verify} messages.
                 * @param message ExtraInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IExtraInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ExtraInfo message, length delimited. Does not implicitly {@link tencent.im.msg.ExtraInfo.verify|verify} messages.
                 * @param message ExtraInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IExtraInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an ExtraInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ExtraInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.ExtraInfo;

                /**
                 * Decodes an ExtraInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ExtraInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.ExtraInfo;

                /**
                 * Verifies an ExtraInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an ExtraInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ExtraInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.ExtraInfo;

                /**
                 * Creates a plain object from an ExtraInfo message. Also converts values to other types if specified.
                 * @param message ExtraInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.ExtraInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ExtraInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ExtraInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a FunFace. */
            interface IFunFace {

                /** FunFace msgTurntable */
                msgTurntable?: (tencent.im.msg.FunFace.ITurntable|null);

                /** FunFace msgBomb */
                msgBomb?: (tencent.im.msg.FunFace.IBomb|null);
            }

            /** Represents a FunFace. */
            class FunFace implements IFunFace {

                /**
                 * Constructs a new FunFace.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IFunFace);

                /** FunFace msgTurntable. */
                public msgTurntable?: (tencent.im.msg.FunFace.ITurntable|null);

                /** FunFace msgBomb. */
                public msgBomb?: (tencent.im.msg.FunFace.IBomb|null);

                /**
                 * Creates a new FunFace instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns FunFace instance
                 */
                public static create(properties?: tencent.im.msg.IFunFace): tencent.im.msg.FunFace;

                /**
                 * Encodes the specified FunFace message. Does not implicitly {@link tencent.im.msg.FunFace.verify|verify} messages.
                 * @param message FunFace message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IFunFace, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified FunFace message, length delimited. Does not implicitly {@link tencent.im.msg.FunFace.verify|verify} messages.
                 * @param message FunFace message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IFunFace, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a FunFace message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns FunFace
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.FunFace;

                /**
                 * Decodes a FunFace message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns FunFace
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.FunFace;

                /**
                 * Verifies a FunFace message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a FunFace message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns FunFace
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.FunFace;

                /**
                 * Creates a plain object from a FunFace message. Also converts values to other types if specified.
                 * @param message FunFace
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.FunFace, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this FunFace to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for FunFace
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace FunFace {

                /** Properties of a Turntable. */
                interface ITurntable {

                    /** Turntable rptUint64UinList */
                    rptUint64UinList?: ((number|Long)[]|null);

                    /** Turntable uint64HitUin */
                    uint64HitUin?: (number|Long|null);

                    /** Turntable strHitUinNick */
                    strHitUinNick?: (string|null);
                }

                /** Represents a Turntable. */
                class Turntable implements ITurntable {

                    /**
                     * Constructs a new Turntable.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: tencent.im.msg.FunFace.ITurntable);

                    /** Turntable rptUint64UinList. */
                    public rptUint64UinList: (number|Long)[];

                    /** Turntable uint64HitUin. */
                    public uint64HitUin: (number|Long);

                    /** Turntable strHitUinNick. */
                    public strHitUinNick: string;

                    /**
                     * Creates a new Turntable instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns Turntable instance
                     */
                    public static create(properties?: tencent.im.msg.FunFace.ITurntable): tencent.im.msg.FunFace.Turntable;

                    /**
                     * Encodes the specified Turntable message. Does not implicitly {@link tencent.im.msg.FunFace.Turntable.verify|verify} messages.
                     * @param message Turntable message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: tencent.im.msg.FunFace.ITurntable, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified Turntable message, length delimited. Does not implicitly {@link tencent.im.msg.FunFace.Turntable.verify|verify} messages.
                     * @param message Turntable message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: tencent.im.msg.FunFace.ITurntable, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a Turntable message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns Turntable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.FunFace.Turntable;

                    /**
                     * Decodes a Turntable message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns Turntable
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.FunFace.Turntable;

                    /**
                     * Verifies a Turntable message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a Turntable message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Turntable
                     */
                    public static fromObject(object: { [k: string]: any }): tencent.im.msg.FunFace.Turntable;

                    /**
                     * Creates a plain object from a Turntable message. Also converts values to other types if specified.
                     * @param message Turntable
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: tencent.im.msg.FunFace.Turntable, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Turntable to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for Turntable
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }

                /** Properties of a Bomb. */
                interface IBomb {

                    /** Bomb boolBurst */
                    boolBurst?: (boolean|null);
                }

                /** Represents a Bomb. */
                class Bomb implements IBomb {

                    /**
                     * Constructs a new Bomb.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: tencent.im.msg.FunFace.IBomb);

                    /** Bomb boolBurst. */
                    public boolBurst: boolean;

                    /**
                     * Creates a new Bomb instance using the specified properties.
                     * @param [properties] Properties to set
                     * @returns Bomb instance
                     */
                    public static create(properties?: tencent.im.msg.FunFace.IBomb): tencent.im.msg.FunFace.Bomb;

                    /**
                     * Encodes the specified Bomb message. Does not implicitly {@link tencent.im.msg.FunFace.Bomb.verify|verify} messages.
                     * @param message Bomb message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encode(message: tencent.im.msg.FunFace.IBomb, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Encodes the specified Bomb message, length delimited. Does not implicitly {@link tencent.im.msg.FunFace.Bomb.verify|verify} messages.
                     * @param message Bomb message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    public static encodeDelimited(message: tencent.im.msg.FunFace.IBomb, writer?: $protobuf.Writer): $protobuf.Writer;

                    /**
                     * Decodes a Bomb message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns Bomb
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.FunFace.Bomb;

                    /**
                     * Decodes a Bomb message from the specified reader or buffer, length delimited.
                     * @param reader Reader or buffer to decode from
                     * @returns Bomb
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.FunFace.Bomb;

                    /**
                     * Verifies a Bomb message.
                     * @param message Plain object to verify
                     * @returns `null` if valid, otherwise the reason why it is not
                     */
                    public static verify(message: { [k: string]: any }): (string|null);

                    /**
                     * Creates a Bomb message from a plain object. Also converts values to their respective internal types.
                     * @param object Plain object
                     * @returns Bomb
                     */
                    public static fromObject(object: { [k: string]: any }): tencent.im.msg.FunFace.Bomb;

                    /**
                     * Creates a plain object from a Bomb message. Also converts values to other types if specified.
                     * @param message Bomb
                     * @param [options] Conversion options
                     * @returns Plain object
                     */
                    public static toObject(message: tencent.im.msg.FunFace.Bomb, options?: $protobuf.IConversionOptions): { [k: string]: any };

                    /**
                     * Converts this Bomb to JSON.
                     * @returns JSON object
                     */
                    public toJSON(): { [k: string]: any };

                    /**
                     * Gets the default type url for Bomb
                     * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                     * @returns The default type url
                     */
                    public static getTypeUrl(typeUrlPrefix?: string): string;
                }
            }

            /** Properties of a SecretFileMsg. */
            interface ISecretFileMsg {

                /** SecretFileMsg bytesFileKey */
                bytesFileKey?: (Uint8Array|null);

                /** SecretFileMsg uint64FromUin */
                uint64FromUin?: (number|Long|null);

                /** SecretFileMsg uint64ToUin */
                uint64ToUin?: (number|Long|null);

                /** SecretFileMsg uint32Status */
                uint32Status?: (number|null);

                /** SecretFileMsg uint32Ttl */
                uint32Ttl?: (number|null);

                /** SecretFileMsg uint32Type */
                uint32Type?: (number|null);

                /** SecretFileMsg uint32EncryptPreheadLength */
                uint32EncryptPreheadLength?: (number|null);

                /** SecretFileMsg uint32EncryptType */
                uint32EncryptType?: (number|null);

                /** SecretFileMsg bytesEncryptKey */
                bytesEncryptKey?: (Uint8Array|null);

                /** SecretFileMsg uint32ReadTimes */
                uint32ReadTimes?: (number|null);

                /** SecretFileMsg uint32LeftTime */
                uint32LeftTime?: (number|null);

                /** SecretFileMsg notOnlineImage */
                notOnlineImage?: (tencent.im.msg.INotOnlineImage|null);

                /** SecretFileMsg elemFlags2 */
                elemFlags2?: (tencent.im.msg.IElemFlags2|null);

                /** SecretFileMsg uint32Opertype */
                uint32Opertype?: (number|null);

                /** SecretFileMsg strFromphonenum */
                strFromphonenum?: (string|null);
            }

            /** Represents a SecretFileMsg. */
            class SecretFileMsg implements ISecretFileMsg {

                /**
                 * Constructs a new SecretFileMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ISecretFileMsg);

                /** SecretFileMsg bytesFileKey. */
                public bytesFileKey: Uint8Array;

                /** SecretFileMsg uint64FromUin. */
                public uint64FromUin: (number|Long);

                /** SecretFileMsg uint64ToUin. */
                public uint64ToUin: (number|Long);

                /** SecretFileMsg uint32Status. */
                public uint32Status: number;

                /** SecretFileMsg uint32Ttl. */
                public uint32Ttl: number;

                /** SecretFileMsg uint32Type. */
                public uint32Type: number;

                /** SecretFileMsg uint32EncryptPreheadLength. */
                public uint32EncryptPreheadLength: number;

                /** SecretFileMsg uint32EncryptType. */
                public uint32EncryptType: number;

                /** SecretFileMsg bytesEncryptKey. */
                public bytesEncryptKey: Uint8Array;

                /** SecretFileMsg uint32ReadTimes. */
                public uint32ReadTimes: number;

                /** SecretFileMsg uint32LeftTime. */
                public uint32LeftTime: number;

                /** SecretFileMsg notOnlineImage. */
                public notOnlineImage?: (tencent.im.msg.INotOnlineImage|null);

                /** SecretFileMsg elemFlags2. */
                public elemFlags2?: (tencent.im.msg.IElemFlags2|null);

                /** SecretFileMsg uint32Opertype. */
                public uint32Opertype: number;

                /** SecretFileMsg strFromphonenum. */
                public strFromphonenum: string;

                /**
                 * Creates a new SecretFileMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SecretFileMsg instance
                 */
                public static create(properties?: tencent.im.msg.ISecretFileMsg): tencent.im.msg.SecretFileMsg;

                /**
                 * Encodes the specified SecretFileMsg message. Does not implicitly {@link tencent.im.msg.SecretFileMsg.verify|verify} messages.
                 * @param message SecretFileMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ISecretFileMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SecretFileMsg message, length delimited. Does not implicitly {@link tencent.im.msg.SecretFileMsg.verify|verify} messages.
                 * @param message SecretFileMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ISecretFileMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SecretFileMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SecretFileMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.SecretFileMsg;

                /**
                 * Decodes a SecretFileMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SecretFileMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.SecretFileMsg;

                /**
                 * Verifies a SecretFileMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SecretFileMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SecretFileMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.SecretFileMsg;

                /**
                 * Creates a plain object from a SecretFileMsg message. Also converts values to other types if specified.
                 * @param message SecretFileMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.SecretFileMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SecretFileMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SecretFileMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace SecretFileMsg {

                /** OperType enum. */
                enum OperType {
                    TYPE_C2C = 0,
                    TYPE_GROUP = 2,
                    TYPE_NEARBA = 3,
                    TYPE_DISCU = 4,
                    TYPE_WPA = 5
                }
            }

            /** Properties of a RichMsg. */
            interface IRichMsg {

                /** RichMsg bytesTemplate_1 */
                bytesTemplate_1?: (Uint8Array|null);

                /** RichMsg uint32ServiceId */
                uint32ServiceId?: (number|null);

                /** RichMsg bytesMsgResid */
                bytesMsgResid?: (Uint8Array|null);

                /** RichMsg uint32Rand */
                uint32Rand?: (number|null);

                /** RichMsg uint32Seq */
                uint32Seq?: (number|null);

                /** RichMsg uint32Flags */
                uint32Flags?: (number|null);
            }

            /** Represents a RichMsg. */
            class RichMsg implements IRichMsg {

                /**
                 * Constructs a new RichMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IRichMsg);

                /** RichMsg bytesTemplate_1. */
                public bytesTemplate_1: Uint8Array;

                /** RichMsg uint32ServiceId. */
                public uint32ServiceId: number;

                /** RichMsg bytesMsgResid. */
                public bytesMsgResid: Uint8Array;

                /** RichMsg uint32Rand. */
                public uint32Rand: number;

                /** RichMsg uint32Seq. */
                public uint32Seq: number;

                /** RichMsg uint32Flags. */
                public uint32Flags: number;

                /**
                 * Creates a new RichMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RichMsg instance
                 */
                public static create(properties?: tencent.im.msg.IRichMsg): tencent.im.msg.RichMsg;

                /**
                 * Encodes the specified RichMsg message. Does not implicitly {@link tencent.im.msg.RichMsg.verify|verify} messages.
                 * @param message RichMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IRichMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RichMsg message, length delimited. Does not implicitly {@link tencent.im.msg.RichMsg.verify|verify} messages.
                 * @param message RichMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IRichMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RichMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RichMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.RichMsg;

                /**
                 * Decodes a RichMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RichMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.RichMsg;

                /**
                 * Verifies a RichMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RichMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RichMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.RichMsg;

                /**
                 * Creates a plain object from a RichMsg message. Also converts values to other types if specified.
                 * @param message RichMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.RichMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RichMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RichMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GroupFile. */
            interface IGroupFile {

                /** GroupFile bytesFilename */
                bytesFilename?: (Uint8Array|null);

                /** GroupFile uint64FileSize */
                uint64FileSize?: (number|Long|null);

                /** GroupFile bytesFileId */
                bytesFileId?: (Uint8Array|null);

                /** GroupFile bytesBatchId */
                bytesBatchId?: (Uint8Array|null);

                /** GroupFile bytesFileKey */
                bytesFileKey?: (Uint8Array|null);

                /** GroupFile bytesMark */
                bytesMark?: (Uint8Array|null);

                /** GroupFile uint64Sequence */
                uint64Sequence?: (number|Long|null);

                /** GroupFile bytesBatchItemId */
                bytesBatchItemId?: (Uint8Array|null);

                /** GroupFile uint32FeedMsgTime */
                uint32FeedMsgTime?: (number|null);

                /** GroupFile bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents a GroupFile. */
            class GroupFile implements IGroupFile {

                /**
                 * Constructs a new GroupFile.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IGroupFile);

                /** GroupFile bytesFilename. */
                public bytesFilename: Uint8Array;

                /** GroupFile uint64FileSize. */
                public uint64FileSize: (number|Long);

                /** GroupFile bytesFileId. */
                public bytesFileId: Uint8Array;

                /** GroupFile bytesBatchId. */
                public bytesBatchId: Uint8Array;

                /** GroupFile bytesFileKey. */
                public bytesFileKey: Uint8Array;

                /** GroupFile bytesMark. */
                public bytesMark: Uint8Array;

                /** GroupFile uint64Sequence. */
                public uint64Sequence: (number|Long);

                /** GroupFile bytesBatchItemId. */
                public bytesBatchItemId: Uint8Array;

                /** GroupFile uint32FeedMsgTime. */
                public uint32FeedMsgTime: number;

                /** GroupFile bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new GroupFile instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GroupFile instance
                 */
                public static create(properties?: tencent.im.msg.IGroupFile): tencent.im.msg.GroupFile;

                /**
                 * Encodes the specified GroupFile message. Does not implicitly {@link tencent.im.msg.GroupFile.verify|verify} messages.
                 * @param message GroupFile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IGroupFile, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GroupFile message, length delimited. Does not implicitly {@link tencent.im.msg.GroupFile.verify|verify} messages.
                 * @param message GroupFile message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IGroupFile, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GroupFile message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GroupFile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.GroupFile;

                /**
                 * Decodes a GroupFile message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GroupFile
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.GroupFile;

                /**
                 * Verifies a GroupFile message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GroupFile message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GroupFile
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.GroupFile;

                /**
                 * Creates a plain object from a GroupFile message. Also converts values to other types if specified.
                 * @param message GroupFile
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.GroupFile, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GroupFile to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GroupFile
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a MarketTrans. */
            interface IMarketTrans {

                /** MarketTrans int32Flag */
                int32Flag?: (number|null);

                /** MarketTrans bytesXml */
                bytesXml?: (Uint8Array|null);

                /** MarketTrans bytesMsgResid */
                bytesMsgResid?: (Uint8Array|null);

                /** MarketTrans uint32Ability */
                uint32Ability?: (number|null);

                /** MarketTrans uint32MinAbility */
                uint32MinAbility?: (number|null);
            }

            /** Represents a MarketTrans. */
            class MarketTrans implements IMarketTrans {

                /**
                 * Constructs a new MarketTrans.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IMarketTrans);

                /** MarketTrans int32Flag. */
                public int32Flag: number;

                /** MarketTrans bytesXml. */
                public bytesXml: Uint8Array;

                /** MarketTrans bytesMsgResid. */
                public bytesMsgResid: Uint8Array;

                /** MarketTrans uint32Ability. */
                public uint32Ability: number;

                /** MarketTrans uint32MinAbility. */
                public uint32MinAbility: number;

                /**
                 * Creates a new MarketTrans instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns MarketTrans instance
                 */
                public static create(properties?: tencent.im.msg.IMarketTrans): tencent.im.msg.MarketTrans;

                /**
                 * Encodes the specified MarketTrans message. Does not implicitly {@link tencent.im.msg.MarketTrans.verify|verify} messages.
                 * @param message MarketTrans message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IMarketTrans, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified MarketTrans message, length delimited. Does not implicitly {@link tencent.im.msg.MarketTrans.verify|verify} messages.
                 * @param message MarketTrans message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IMarketTrans, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a MarketTrans message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns MarketTrans
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.MarketTrans;

                /**
                 * Decodes a MarketTrans message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns MarketTrans
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.MarketTrans;

                /**
                 * Verifies a MarketTrans message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a MarketTrans message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns MarketTrans
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.MarketTrans;

                /**
                 * Creates a plain object from a MarketTrans message. Also converts values to other types if specified.
                 * @param message MarketTrans
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.MarketTrans, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this MarketTrans to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for MarketTrans
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a PubGroup. */
            interface IPubGroup {

                /** PubGroup bytesNickname */
                bytesNickname?: (Uint8Array|null);

                /** PubGroup uint32Gender */
                uint32Gender?: (number|null);

                /** PubGroup uint32Age */
                uint32Age?: (number|null);

                /** PubGroup uint32Distance */
                uint32Distance?: (number|null);
            }

            /** Represents a PubGroup. */
            class PubGroup implements IPubGroup {

                /**
                 * Constructs a new PubGroup.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IPubGroup);

                /** PubGroup bytesNickname. */
                public bytesNickname: Uint8Array;

                /** PubGroup uint32Gender. */
                public uint32Gender: number;

                /** PubGroup uint32Age. */
                public uint32Age: number;

                /** PubGroup uint32Distance. */
                public uint32Distance: number;

                /**
                 * Creates a new PubGroup instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns PubGroup instance
                 */
                public static create(properties?: tencent.im.msg.IPubGroup): tencent.im.msg.PubGroup;

                /**
                 * Encodes the specified PubGroup message. Does not implicitly {@link tencent.im.msg.PubGroup.verify|verify} messages.
                 * @param message PubGroup message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IPubGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified PubGroup message, length delimited. Does not implicitly {@link tencent.im.msg.PubGroup.verify|verify} messages.
                 * @param message PubGroup message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IPubGroup, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a PubGroup message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns PubGroup
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.PubGroup;

                /**
                 * Decodes a PubGroup message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns PubGroup
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.PubGroup;

                /**
                 * Verifies a PubGroup message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a PubGroup message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns PubGroup
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.PubGroup;

                /**
                 * Creates a plain object from a PubGroup message. Also converts values to other types if specified.
                 * @param message PubGroup
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.PubGroup, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this PubGroup to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for PubGroup
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a MsgBody_subtype4. */
            interface IMsgBody_subtype4 {

                /** MsgBody_subtype4 msgNotOnlineFile */
                msgNotOnlineFile?: (tencent.im.msg.INotOnlineFile|null);

                /** MsgBody_subtype4 uint32MsgTime */
                uint32MsgTime?: (number|null);
            }

            /** Represents a MsgBody_subtype4. */
            class MsgBody_subtype4 implements IMsgBody_subtype4 {

                /**
                 * Constructs a new MsgBody_subtype4.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IMsgBody_subtype4);

                /** MsgBody_subtype4 msgNotOnlineFile. */
                public msgNotOnlineFile?: (tencent.im.msg.INotOnlineFile|null);

                /** MsgBody_subtype4 uint32MsgTime. */
                public uint32MsgTime: number;

                /**
                 * Creates a new MsgBody_subtype4 instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns MsgBody_subtype4 instance
                 */
                public static create(properties?: tencent.im.msg.IMsgBody_subtype4): tencent.im.msg.MsgBody_subtype4;

                /**
                 * Encodes the specified MsgBody_subtype4 message. Does not implicitly {@link tencent.im.msg.MsgBody_subtype4.verify|verify} messages.
                 * @param message MsgBody_subtype4 message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IMsgBody_subtype4, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified MsgBody_subtype4 message, length delimited. Does not implicitly {@link tencent.im.msg.MsgBody_subtype4.verify|verify} messages.
                 * @param message MsgBody_subtype4 message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IMsgBody_subtype4, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a MsgBody_subtype4 message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns MsgBody_subtype4
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.MsgBody_subtype4;

                /**
                 * Decodes a MsgBody_subtype4 message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns MsgBody_subtype4
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.MsgBody_subtype4;

                /**
                 * Verifies a MsgBody_subtype4 message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a MsgBody_subtype4 message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns MsgBody_subtype4
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.MsgBody_subtype4;

                /**
                 * Creates a plain object from a MsgBody_subtype4 message. Also converts values to other types if specified.
                 * @param message MsgBody_subtype4
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.MsgBody_subtype4, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this MsgBody_subtype4 to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for MsgBody_subtype4
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a TmpPtt. */
            interface ITmpPtt {

                /** TmpPtt uint32FileType */
                uint32FileType?: (number|null);

                /** TmpPtt bytesFileUuid */
                bytesFileUuid?: (Uint8Array|null);

                /** TmpPtt bytesFileMd5 */
                bytesFileMd5?: (Uint8Array|null);

                /** TmpPtt bytesFileName */
                bytesFileName?: (Uint8Array|null);

                /** TmpPtt uint32FileSize */
                uint32FileSize?: (number|null);

                /** TmpPtt uint64PttTimes */
                uint64PttTimes?: (number|null);

                /** TmpPtt uint32UserType */
                uint32UserType?: (number|null);

                /** TmpPtt uint32PtttransFlag */
                uint32PtttransFlag?: (number|null);

                /** TmpPtt uint32BusiType */
                uint32BusiType?: (number|null);

                /** TmpPtt uint64MsgId */
                uint64MsgId?: (number|Long|null);

                /** TmpPtt bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);

                /** TmpPtt pttEncodeData */
                pttEncodeData?: (Uint8Array|null);
            }

            /** Represents a TmpPtt. */
            class TmpPtt implements ITmpPtt {

                /**
                 * Constructs a new TmpPtt.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ITmpPtt);

                /** TmpPtt uint32FileType. */
                public uint32FileType: number;

                /** TmpPtt bytesFileUuid. */
                public bytesFileUuid: Uint8Array;

                /** TmpPtt bytesFileMd5. */
                public bytesFileMd5: Uint8Array;

                /** TmpPtt bytesFileName. */
                public bytesFileName: Uint8Array;

                /** TmpPtt uint32FileSize. */
                public uint32FileSize: number;

                /** TmpPtt uint64PttTimes. */
                public uint64PttTimes: number;

                /** TmpPtt uint32UserType. */
                public uint32UserType: number;

                /** TmpPtt uint32PtttransFlag. */
                public uint32PtttransFlag: number;

                /** TmpPtt uint32BusiType. */
                public uint32BusiType: number;

                /** TmpPtt uint64MsgId. */
                public uint64MsgId: (number|Long);

                /** TmpPtt bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /** TmpPtt pttEncodeData. */
                public pttEncodeData: Uint8Array;

                /**
                 * Creates a new TmpPtt instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns TmpPtt instance
                 */
                public static create(properties?: tencent.im.msg.ITmpPtt): tencent.im.msg.TmpPtt;

                /**
                 * Encodes the specified TmpPtt message. Does not implicitly {@link tencent.im.msg.TmpPtt.verify|verify} messages.
                 * @param message TmpPtt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ITmpPtt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified TmpPtt message, length delimited. Does not implicitly {@link tencent.im.msg.TmpPtt.verify|verify} messages.
                 * @param message TmpPtt message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ITmpPtt, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a TmpPtt message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns TmpPtt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.TmpPtt;

                /**
                 * Decodes a TmpPtt message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns TmpPtt
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.TmpPtt;

                /**
                 * Verifies a TmpPtt message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a TmpPtt message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns TmpPtt
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.TmpPtt;

                /**
                 * Creates a plain object from a TmpPtt message. Also converts values to other types if specified.
                 * @param message TmpPtt
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.TmpPtt, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this TmpPtt to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for TmpPtt
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ShakeWindow. */
            interface IShakeWindow {

                /** ShakeWindow uint32Type */
                uint32Type?: (number|null);

                /** ShakeWindow uint32Reserve */
                uint32Reserve?: (number|null);

                /** ShakeWindow uint64Uin */
                uint64Uin?: (number|Long|null);
            }

            /** Represents a ShakeWindow. */
            class ShakeWindow implements IShakeWindow {

                /**
                 * Constructs a new ShakeWindow.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IShakeWindow);

                /** ShakeWindow uint32Type. */
                public uint32Type: number;

                /** ShakeWindow uint32Reserve. */
                public uint32Reserve: number;

                /** ShakeWindow uint64Uin. */
                public uint64Uin: (number|Long);

                /**
                 * Creates a new ShakeWindow instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ShakeWindow instance
                 */
                public static create(properties?: tencent.im.msg.IShakeWindow): tencent.im.msg.ShakeWindow;

                /**
                 * Encodes the specified ShakeWindow message. Does not implicitly {@link tencent.im.msg.ShakeWindow.verify|verify} messages.
                 * @param message ShakeWindow message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IShakeWindow, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ShakeWindow message, length delimited. Does not implicitly {@link tencent.im.msg.ShakeWindow.verify|verify} messages.
                 * @param message ShakeWindow message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IShakeWindow, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ShakeWindow message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ShakeWindow
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.ShakeWindow;

                /**
                 * Decodes a ShakeWindow message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ShakeWindow
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.ShakeWindow;

                /**
                 * Verifies a ShakeWindow message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ShakeWindow message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ShakeWindow
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.ShakeWindow;

                /**
                 * Creates a plain object from a ShakeWindow message. Also converts values to other types if specified.
                 * @param message ShakeWindow
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.ShakeWindow, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ShakeWindow to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ShakeWindow
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a PubAccount. */
            interface IPubAccount {

                /** PubAccount bytesBuf */
                bytesBuf?: (Uint8Array|null);

                /** PubAccount uint64PubAccountUin */
                uint64PubAccountUin?: (number|Long|null);
            }

            /** Represents a PubAccount. */
            class PubAccount implements IPubAccount {

                /**
                 * Constructs a new PubAccount.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IPubAccount);

                /** PubAccount bytesBuf. */
                public bytesBuf: Uint8Array;

                /** PubAccount uint64PubAccountUin. */
                public uint64PubAccountUin: (number|Long);

                /**
                 * Creates a new PubAccount instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns PubAccount instance
                 */
                public static create(properties?: tencent.im.msg.IPubAccount): tencent.im.msg.PubAccount;

                /**
                 * Encodes the specified PubAccount message. Does not implicitly {@link tencent.im.msg.PubAccount.verify|verify} messages.
                 * @param message PubAccount message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IPubAccount, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified PubAccount message, length delimited. Does not implicitly {@link tencent.im.msg.PubAccount.verify|verify} messages.
                 * @param message PubAccount message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IPubAccount, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a PubAccount message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns PubAccount
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.PubAccount;

                /**
                 * Decodes a PubAccount message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns PubAccount
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.PubAccount;

                /**
                 * Verifies a PubAccount message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a PubAccount message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns PubAccount
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.PubAccount;

                /**
                 * Creates a plain object from a PubAccount message. Also converts values to other types if specified.
                 * @param message PubAccount
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.PubAccount, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this PubAccount to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for PubAccount
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a TipsInfo. */
            interface ITipsInfo {

                /** TipsInfo text */
                text?: (string|null);
            }

            /** Represents a TipsInfo. */
            class TipsInfo implements ITipsInfo {

                /**
                 * Constructs a new TipsInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ITipsInfo);

                /** TipsInfo text. */
                public text: string;

                /**
                 * Creates a new TipsInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns TipsInfo instance
                 */
                public static create(properties?: tencent.im.msg.ITipsInfo): tencent.im.msg.TipsInfo;

                /**
                 * Encodes the specified TipsInfo message. Does not implicitly {@link tencent.im.msg.TipsInfo.verify|verify} messages.
                 * @param message TipsInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ITipsInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified TipsInfo message, length delimited. Does not implicitly {@link tencent.im.msg.TipsInfo.verify|verify} messages.
                 * @param message TipsInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ITipsInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a TipsInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns TipsInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.TipsInfo;

                /**
                 * Decodes a TipsInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns TipsInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.TipsInfo;

                /**
                 * Verifies a TipsInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a TipsInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns TipsInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.TipsInfo;

                /**
                 * Creates a plain object from a TipsInfo message. Also converts values to other types if specified.
                 * @param message TipsInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.TipsInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this TipsInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for TipsInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an AnonymousGroupMsg. */
            interface IAnonymousGroupMsg {

                /** AnonymousGroupMsg uint32Flags */
                uint32Flags?: (number|null);

                /** AnonymousGroupMsg strAnonId */
                strAnonId?: (Uint8Array|null);

                /** AnonymousGroupMsg strAnonNick */
                strAnonNick?: (Uint8Array|null);

                /** AnonymousGroupMsg uint32HeadPortrait */
                uint32HeadPortrait?: (number|null);

                /** AnonymousGroupMsg uint32ExpireTime */
                uint32ExpireTime?: (number|null);

                /** AnonymousGroupMsg uint32BubbleId */
                uint32BubbleId?: (number|null);

                /** AnonymousGroupMsg strRankColor */
                strRankColor?: (Uint8Array|null);
            }

            /** Represents an AnonymousGroupMsg. */
            class AnonymousGroupMsg implements IAnonymousGroupMsg {

                /**
                 * Constructs a new AnonymousGroupMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IAnonymousGroupMsg);

                /** AnonymousGroupMsg uint32Flags. */
                public uint32Flags: number;

                /** AnonymousGroupMsg strAnonId. */
                public strAnonId: Uint8Array;

                /** AnonymousGroupMsg strAnonNick. */
                public strAnonNick: Uint8Array;

                /** AnonymousGroupMsg uint32HeadPortrait. */
                public uint32HeadPortrait: number;

                /** AnonymousGroupMsg uint32ExpireTime. */
                public uint32ExpireTime: number;

                /** AnonymousGroupMsg uint32BubbleId. */
                public uint32BubbleId: number;

                /** AnonymousGroupMsg strRankColor. */
                public strRankColor: Uint8Array;

                /**
                 * Creates a new AnonymousGroupMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns AnonymousGroupMsg instance
                 */
                public static create(properties?: tencent.im.msg.IAnonymousGroupMsg): tencent.im.msg.AnonymousGroupMsg;

                /**
                 * Encodes the specified AnonymousGroupMsg message. Does not implicitly {@link tencent.im.msg.AnonymousGroupMsg.verify|verify} messages.
                 * @param message AnonymousGroupMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IAnonymousGroupMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified AnonymousGroupMsg message, length delimited. Does not implicitly {@link tencent.im.msg.AnonymousGroupMsg.verify|verify} messages.
                 * @param message AnonymousGroupMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IAnonymousGroupMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an AnonymousGroupMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns AnonymousGroupMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.AnonymousGroupMsg;

                /**
                 * Decodes an AnonymousGroupMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns AnonymousGroupMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.AnonymousGroupMsg;

                /**
                 * Verifies an AnonymousGroupMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an AnonymousGroupMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns AnonymousGroupMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.AnonymousGroupMsg;

                /**
                 * Creates a plain object from an AnonymousGroupMsg message. Also converts values to other types if specified.
                 * @param message AnonymousGroupMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.AnonymousGroupMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this AnonymousGroupMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for AnonymousGroupMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a QQLiveOld. */
            interface IQQLiveOld {

                /** QQLiveOld uint32SubCmd */
                uint32SubCmd?: (number|null);

                /** QQLiveOld strShowText */
                strShowText?: (Uint8Array|null);

                /** QQLiveOld strParam */
                strParam?: (Uint8Array|null);

                /** QQLiveOld strIntroduce */
                strIntroduce?: (Uint8Array|null);
            }

            /** Represents a QQLiveOld. */
            class QQLiveOld implements IQQLiveOld {

                /**
                 * Constructs a new QQLiveOld.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IQQLiveOld);

                /** QQLiveOld uint32SubCmd. */
                public uint32SubCmd: number;

                /** QQLiveOld strShowText. */
                public strShowText: Uint8Array;

                /** QQLiveOld strParam. */
                public strParam: Uint8Array;

                /** QQLiveOld strIntroduce. */
                public strIntroduce: Uint8Array;

                /**
                 * Creates a new QQLiveOld instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns QQLiveOld instance
                 */
                public static create(properties?: tencent.im.msg.IQQLiveOld): tencent.im.msg.QQLiveOld;

                /**
                 * Encodes the specified QQLiveOld message. Does not implicitly {@link tencent.im.msg.QQLiveOld.verify|verify} messages.
                 * @param message QQLiveOld message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IQQLiveOld, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified QQLiveOld message, length delimited. Does not implicitly {@link tencent.im.msg.QQLiveOld.verify|verify} messages.
                 * @param message QQLiveOld message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IQQLiveOld, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a QQLiveOld message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns QQLiveOld
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.QQLiveOld;

                /**
                 * Decodes a QQLiveOld message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns QQLiveOld
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.QQLiveOld;

                /**
                 * Verifies a QQLiveOld message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a QQLiveOld message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns QQLiveOld
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.QQLiveOld;

                /**
                 * Creates a plain object from a QQLiveOld message. Also converts values to other types if specified.
                 * @param message QQLiveOld
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.QQLiveOld, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this QQLiveOld to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for QQLiveOld
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a QQWalletMsg. */
            interface IQQWalletMsg {

                /** QQWalletMsg aioBody */
                aioBody?: (tencent.im.msg.IQQWalletAioBody|null);
            }

            /** Represents a QQWalletMsg. */
            class QQWalletMsg implements IQQWalletMsg {

                /**
                 * Constructs a new QQWalletMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IQQWalletMsg);

                /** QQWalletMsg aioBody. */
                public aioBody?: (tencent.im.msg.IQQWalletAioBody|null);

                /**
                 * Creates a new QQWalletMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns QQWalletMsg instance
                 */
                public static create(properties?: tencent.im.msg.IQQWalletMsg): tencent.im.msg.QQWalletMsg;

                /**
                 * Encodes the specified QQWalletMsg message. Does not implicitly {@link tencent.im.msg.QQWalletMsg.verify|verify} messages.
                 * @param message QQWalletMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IQQWalletMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified QQWalletMsg message, length delimited. Does not implicitly {@link tencent.im.msg.QQWalletMsg.verify|verify} messages.
                 * @param message QQWalletMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IQQWalletMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a QQWalletMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns QQWalletMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.QQWalletMsg;

                /**
                 * Decodes a QQWalletMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns QQWalletMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.QQWalletMsg;

                /**
                 * Verifies a QQWalletMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a QQWalletMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns QQWalletMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.QQWalletMsg;

                /**
                 * Creates a plain object from a QQWalletMsg message. Also converts values to other types if specified.
                 * @param message QQWalletMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.QQWalletMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this QQWalletMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for QQWalletMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a QQWalletAioBody. */
            interface IQQWalletAioBody {

                /** QQWalletAioBody uint64Senduin */
                uint64Senduin?: (number|Long|null);

                /** QQWalletAioBody sender */
                sender?: (tencent.im.msg.IQQWalletAioElem|null);

                /** QQWalletAioBody receiver */
                receiver?: (tencent.im.msg.IQQWalletAioElem|null);

                /** QQWalletAioBody sint32Channelid */
                sint32Channelid?: (number|null);

                /** QQWalletAioBody sint32Templateid */
                sint32Templateid?: (number|null);

                /** QQWalletAioBody uint32Resend */
                uint32Resend?: (number|null);

                /** QQWalletAioBody uint32MsgPriority */
                uint32MsgPriority?: (number|null);

                /** QQWalletAioBody sint32Redtype */
                sint32Redtype?: (number|null);

                /** QQWalletAioBody bytesBillno */
                bytesBillno?: (Uint8Array|null);

                /** QQWalletAioBody bytesAuthkey */
                bytesAuthkey?: (Uint8Array|null);

                /** QQWalletAioBody sint32Sessiontype */
                sint32Sessiontype?: (number|null);

                /** QQWalletAioBody sint32Msgtype */
                sint32Msgtype?: (number|null);

                /** QQWalletAioBody sint32Envelopeid */
                sint32Envelopeid?: (number|null);

                /** QQWalletAioBody bytesName */
                bytesName?: (Uint8Array|null);

                /** QQWalletAioBody sint32Conftype */
                sint32Conftype?: (number|null);

                /** QQWalletAioBody sint32MsgFrom */
                sint32MsgFrom?: (number|null);

                /** QQWalletAioBody bytesPcBody */
                bytesPcBody?: (Uint8Array|null);

                /** QQWalletAioBody stringIndex */
                stringIndex?: (Uint8Array|null);

                /** QQWalletAioBody uint32Redchannel */
                uint32Redchannel?: (number|null);

                /** QQWalletAioBody uint64GrapUin */
                uint64GrapUin?: ((number|Long)[]|null);

                /** QQWalletAioBody bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents a QQWalletAioBody. */
            class QQWalletAioBody implements IQQWalletAioBody {

                /**
                 * Constructs a new QQWalletAioBody.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IQQWalletAioBody);

                /** QQWalletAioBody uint64Senduin. */
                public uint64Senduin: (number|Long);

                /** QQWalletAioBody sender. */
                public sender?: (tencent.im.msg.IQQWalletAioElem|null);

                /** QQWalletAioBody receiver. */
                public receiver?: (tencent.im.msg.IQQWalletAioElem|null);

                /** QQWalletAioBody sint32Channelid. */
                public sint32Channelid: number;

                /** QQWalletAioBody sint32Templateid. */
                public sint32Templateid: number;

                /** QQWalletAioBody uint32Resend. */
                public uint32Resend: number;

                /** QQWalletAioBody uint32MsgPriority. */
                public uint32MsgPriority: number;

                /** QQWalletAioBody sint32Redtype. */
                public sint32Redtype: number;

                /** QQWalletAioBody bytesBillno. */
                public bytesBillno: Uint8Array;

                /** QQWalletAioBody bytesAuthkey. */
                public bytesAuthkey: Uint8Array;

                /** QQWalletAioBody sint32Sessiontype. */
                public sint32Sessiontype: number;

                /** QQWalletAioBody sint32Msgtype. */
                public sint32Msgtype: number;

                /** QQWalletAioBody sint32Envelopeid. */
                public sint32Envelopeid: number;

                /** QQWalletAioBody bytesName. */
                public bytesName: Uint8Array;

                /** QQWalletAioBody sint32Conftype. */
                public sint32Conftype: number;

                /** QQWalletAioBody sint32MsgFrom. */
                public sint32MsgFrom: number;

                /** QQWalletAioBody bytesPcBody. */
                public bytesPcBody: Uint8Array;

                /** QQWalletAioBody stringIndex. */
                public stringIndex: Uint8Array;

                /** QQWalletAioBody uint32Redchannel. */
                public uint32Redchannel: number;

                /** QQWalletAioBody uint64GrapUin. */
                public uint64GrapUin: (number|Long)[];

                /** QQWalletAioBody bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new QQWalletAioBody instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns QQWalletAioBody instance
                 */
                public static create(properties?: tencent.im.msg.IQQWalletAioBody): tencent.im.msg.QQWalletAioBody;

                /**
                 * Encodes the specified QQWalletAioBody message. Does not implicitly {@link tencent.im.msg.QQWalletAioBody.verify|verify} messages.
                 * @param message QQWalletAioBody message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IQQWalletAioBody, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified QQWalletAioBody message, length delimited. Does not implicitly {@link tencent.im.msg.QQWalletAioBody.verify|verify} messages.
                 * @param message QQWalletAioBody message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IQQWalletAioBody, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a QQWalletAioBody message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns QQWalletAioBody
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.QQWalletAioBody;

                /**
                 * Decodes a QQWalletAioBody message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns QQWalletAioBody
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.QQWalletAioBody;

                /**
                 * Verifies a QQWalletAioBody message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a QQWalletAioBody message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns QQWalletAioBody
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.QQWalletAioBody;

                /**
                 * Creates a plain object from a QQWalletAioBody message. Also converts values to other types if specified.
                 * @param message QQWalletAioBody
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.QQWalletAioBody, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this QQWalletAioBody to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for QQWalletAioBody
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a QQWalletAioElem. */
            interface IQQWalletAioElem {

                /** QQWalletAioElem uint32Background */
                uint32Background?: (number|null);

                /** QQWalletAioElem uint32Icon */
                uint32Icon?: (number|null);

                /** QQWalletAioElem bytesTitle */
                bytesTitle?: (Uint8Array|null);

                /** QQWalletAioElem bytesSubtitle */
                bytesSubtitle?: (Uint8Array|null);

                /** QQWalletAioElem bytesContent */
                bytesContent?: (Uint8Array|null);

                /** QQWalletAioElem bytesLinkurl */
                bytesLinkurl?: (Uint8Array|null);

                /** QQWalletAioElem bytesBlackstripe */
                bytesBlackstripe?: (Uint8Array|null);

                /** QQWalletAioElem bytesNotice */
                bytesNotice?: (Uint8Array|null);

                /** QQWalletAioElem uint32TitleColor */
                uint32TitleColor?: (number|null);

                /** QQWalletAioElem uint32SubtitleColor */
                uint32SubtitleColor?: (number|null);

                /** QQWalletAioElem bytesActionsPriority */
                bytesActionsPriority?: (Uint8Array|null);

                /** QQWalletAioElem bytesJumpUrl */
                bytesJumpUrl?: (Uint8Array|null);

                /** QQWalletAioElem bytesNativeIos */
                bytesNativeIos?: (Uint8Array|null);

                /** QQWalletAioElem bytesNativeAndroid */
                bytesNativeAndroid?: (Uint8Array|null);

                /** QQWalletAioElem bytesIconurl */
                bytesIconurl?: (Uint8Array|null);

                /** QQWalletAioElem uint32ContentColor */
                uint32ContentColor?: (number|null);

                /** QQWalletAioElem uint32ContentBgcolor */
                uint32ContentBgcolor?: (number|null);

                /** QQWalletAioElem bytesAioImageLeft */
                bytesAioImageLeft?: (Uint8Array|null);

                /** QQWalletAioElem bytesAioImageRight */
                bytesAioImageRight?: (Uint8Array|null);

                /** QQWalletAioElem bytesCftImage */
                bytesCftImage?: (Uint8Array|null);

                /** QQWalletAioElem bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents a QQWalletAioElem. */
            class QQWalletAioElem implements IQQWalletAioElem {

                /**
                 * Constructs a new QQWalletAioElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IQQWalletAioElem);

                /** QQWalletAioElem uint32Background. */
                public uint32Background: number;

                /** QQWalletAioElem uint32Icon. */
                public uint32Icon: number;

                /** QQWalletAioElem bytesTitle. */
                public bytesTitle: Uint8Array;

                /** QQWalletAioElem bytesSubtitle. */
                public bytesSubtitle: Uint8Array;

                /** QQWalletAioElem bytesContent. */
                public bytesContent: Uint8Array;

                /** QQWalletAioElem bytesLinkurl. */
                public bytesLinkurl: Uint8Array;

                /** QQWalletAioElem bytesBlackstripe. */
                public bytesBlackstripe: Uint8Array;

                /** QQWalletAioElem bytesNotice. */
                public bytesNotice: Uint8Array;

                /** QQWalletAioElem uint32TitleColor. */
                public uint32TitleColor: number;

                /** QQWalletAioElem uint32SubtitleColor. */
                public uint32SubtitleColor: number;

                /** QQWalletAioElem bytesActionsPriority. */
                public bytesActionsPriority: Uint8Array;

                /** QQWalletAioElem bytesJumpUrl. */
                public bytesJumpUrl: Uint8Array;

                /** QQWalletAioElem bytesNativeIos. */
                public bytesNativeIos: Uint8Array;

                /** QQWalletAioElem bytesNativeAndroid. */
                public bytesNativeAndroid: Uint8Array;

                /** QQWalletAioElem bytesIconurl. */
                public bytesIconurl: Uint8Array;

                /** QQWalletAioElem uint32ContentColor. */
                public uint32ContentColor: number;

                /** QQWalletAioElem uint32ContentBgcolor. */
                public uint32ContentBgcolor: number;

                /** QQWalletAioElem bytesAioImageLeft. */
                public bytesAioImageLeft: Uint8Array;

                /** QQWalletAioElem bytesAioImageRight. */
                public bytesAioImageRight: Uint8Array;

                /** QQWalletAioElem bytesCftImage. */
                public bytesCftImage: Uint8Array;

                /** QQWalletAioElem bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new QQWalletAioElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns QQWalletAioElem instance
                 */
                public static create(properties?: tencent.im.msg.IQQWalletAioElem): tencent.im.msg.QQWalletAioElem;

                /**
                 * Encodes the specified QQWalletAioElem message. Does not implicitly {@link tencent.im.msg.QQWalletAioElem.verify|verify} messages.
                 * @param message QQWalletAioElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IQQWalletAioElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified QQWalletAioElem message, length delimited. Does not implicitly {@link tencent.im.msg.QQWalletAioElem.verify|verify} messages.
                 * @param message QQWalletAioElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IQQWalletAioElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a QQWalletAioElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns QQWalletAioElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.QQWalletAioElem;

                /**
                 * Decodes a QQWalletAioElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns QQWalletAioElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.QQWalletAioElem;

                /**
                 * Verifies a QQWalletAioElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a QQWalletAioElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns QQWalletAioElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.QQWalletAioElem;

                /**
                 * Creates a plain object from a QQWalletAioElem message. Also converts values to other types if specified.
                 * @param message QQWalletAioElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.QQWalletAioElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this QQWalletAioElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for QQWalletAioElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a LifeOnlineAccount. */
            interface ILifeOnlineAccount {

                /** LifeOnlineAccount uint64UniqueId */
                uint64UniqueId?: (number|Long|null);

                /** LifeOnlineAccount uint32Op */
                uint32Op?: (number|null);

                /** LifeOnlineAccount uint32ShowTime */
                uint32ShowTime?: (number|null);

                /** LifeOnlineAccount uint32Report */
                uint32Report?: (number|null);

                /** LifeOnlineAccount uint32Ack */
                uint32Ack?: (number|null);

                /** LifeOnlineAccount uint64Bitmap */
                uint64Bitmap?: (number|Long|null);

                /** LifeOnlineAccount gdtImpData */
                gdtImpData?: (Uint8Array|null);

                /** LifeOnlineAccount gdtCliData */
                gdtCliData?: (Uint8Array|null);

                /** LifeOnlineAccount viewId */
                viewId?: (Uint8Array|null);
            }

            /** Represents a LifeOnlineAccount. */
            class LifeOnlineAccount implements ILifeOnlineAccount {

                /**
                 * Constructs a new LifeOnlineAccount.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ILifeOnlineAccount);

                /** LifeOnlineAccount uint64UniqueId. */
                public uint64UniqueId: (number|Long);

                /** LifeOnlineAccount uint32Op. */
                public uint32Op: number;

                /** LifeOnlineAccount uint32ShowTime. */
                public uint32ShowTime: number;

                /** LifeOnlineAccount uint32Report. */
                public uint32Report: number;

                /** LifeOnlineAccount uint32Ack. */
                public uint32Ack: number;

                /** LifeOnlineAccount uint64Bitmap. */
                public uint64Bitmap: (number|Long);

                /** LifeOnlineAccount gdtImpData. */
                public gdtImpData: Uint8Array;

                /** LifeOnlineAccount gdtCliData. */
                public gdtCliData: Uint8Array;

                /** LifeOnlineAccount viewId. */
                public viewId: Uint8Array;

                /**
                 * Creates a new LifeOnlineAccount instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns LifeOnlineAccount instance
                 */
                public static create(properties?: tencent.im.msg.ILifeOnlineAccount): tencent.im.msg.LifeOnlineAccount;

                /**
                 * Encodes the specified LifeOnlineAccount message. Does not implicitly {@link tencent.im.msg.LifeOnlineAccount.verify|verify} messages.
                 * @param message LifeOnlineAccount message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ILifeOnlineAccount, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified LifeOnlineAccount message, length delimited. Does not implicitly {@link tencent.im.msg.LifeOnlineAccount.verify|verify} messages.
                 * @param message LifeOnlineAccount message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ILifeOnlineAccount, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a LifeOnlineAccount message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns LifeOnlineAccount
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.LifeOnlineAccount;

                /**
                 * Decodes a LifeOnlineAccount message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns LifeOnlineAccount
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.LifeOnlineAccount;

                /**
                 * Verifies a LifeOnlineAccount message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a LifeOnlineAccount message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns LifeOnlineAccount
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.LifeOnlineAccount;

                /**
                 * Creates a plain object from a LifeOnlineAccount message. Also converts values to other types if specified.
                 * @param message LifeOnlineAccount
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.LifeOnlineAccount, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this LifeOnlineAccount to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for LifeOnlineAccount
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a CrmElem. */
            interface ICrmElem {

                /** CrmElem crmBuf */
                crmBuf?: (Uint8Array|null);

                /** CrmElem bytesMsgResid */
                bytesMsgResid?: (Uint8Array|null);

                /** CrmElem uint32QidianFlag */
                uint32QidianFlag?: (number|null);

                /** CrmElem uint32PushFlag */
                uint32PushFlag?: (number|null);

                /** CrmElem uint32CountFlag */
                uint32CountFlag?: (number|null);
            }

            /** Represents a CrmElem. */
            class CrmElem implements ICrmElem {

                /**
                 * Constructs a new CrmElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ICrmElem);

                /** CrmElem crmBuf. */
                public crmBuf: Uint8Array;

                /** CrmElem bytesMsgResid. */
                public bytesMsgResid: Uint8Array;

                /** CrmElem uint32QidianFlag. */
                public uint32QidianFlag: number;

                /** CrmElem uint32PushFlag. */
                public uint32PushFlag: number;

                /** CrmElem uint32CountFlag. */
                public uint32CountFlag: number;

                /**
                 * Creates a new CrmElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CrmElem instance
                 */
                public static create(properties?: tencent.im.msg.ICrmElem): tencent.im.msg.CrmElem;

                /**
                 * Encodes the specified CrmElem message. Does not implicitly {@link tencent.im.msg.CrmElem.verify|verify} messages.
                 * @param message CrmElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ICrmElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CrmElem message, length delimited. Does not implicitly {@link tencent.im.msg.CrmElem.verify|verify} messages.
                 * @param message CrmElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ICrmElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CrmElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CrmElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.CrmElem;

                /**
                 * Decodes a CrmElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CrmElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.CrmElem;

                /**
                 * Verifies a CrmElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CrmElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CrmElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.CrmElem;

                /**
                 * Creates a plain object from a CrmElem message. Also converts values to other types if specified.
                 * @param message CrmElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.CrmElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CrmElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CrmElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ConferenceTipsInfo. */
            interface IConferenceTipsInfo {

                /** ConferenceTipsInfo uint32SessionType */
                uint32SessionType?: (number|null);

                /** ConferenceTipsInfo uint64SessionUin */
                uint64SessionUin?: (number|Long|null);

                /** ConferenceTipsInfo strText */
                strText?: (string|null);
            }

            /** Represents a ConferenceTipsInfo. */
            class ConferenceTipsInfo implements IConferenceTipsInfo {

                /**
                 * Constructs a new ConferenceTipsInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IConferenceTipsInfo);

                /** ConferenceTipsInfo uint32SessionType. */
                public uint32SessionType: number;

                /** ConferenceTipsInfo uint64SessionUin. */
                public uint64SessionUin: (number|Long);

                /** ConferenceTipsInfo strText. */
                public strText: string;

                /**
                 * Creates a new ConferenceTipsInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ConferenceTipsInfo instance
                 */
                public static create(properties?: tencent.im.msg.IConferenceTipsInfo): tencent.im.msg.ConferenceTipsInfo;

                /**
                 * Encodes the specified ConferenceTipsInfo message. Does not implicitly {@link tencent.im.msg.ConferenceTipsInfo.verify|verify} messages.
                 * @param message ConferenceTipsInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IConferenceTipsInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ConferenceTipsInfo message, length delimited. Does not implicitly {@link tencent.im.msg.ConferenceTipsInfo.verify|verify} messages.
                 * @param message ConferenceTipsInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IConferenceTipsInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ConferenceTipsInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ConferenceTipsInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.ConferenceTipsInfo;

                /**
                 * Decodes a ConferenceTipsInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ConferenceTipsInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.ConferenceTipsInfo;

                /**
                 * Verifies a ConferenceTipsInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ConferenceTipsInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ConferenceTipsInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.ConferenceTipsInfo;

                /**
                 * Creates a plain object from a ConferenceTipsInfo message. Also converts values to other types if specified.
                 * @param message ConferenceTipsInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.ConferenceTipsInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ConferenceTipsInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ConferenceTipsInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace ConferenceTipsInfo {

                /** ECONF_SESSION_TYPE enum. */
                enum ECONF_SESSION_TYPE {
                    ECONFST_NONE = 0,
                    ECONFST_DISCUSS_AV = 1,
                    ECONFST_BUDDY_AV = 2
                }
            }

            /** Properties of a RedBagInfo. */
            interface IRedBagInfo {

                /** RedBagInfo redbagType */
                redbagType?: (number|null);
            }

            /** Represents a RedBagInfo. */
            class RedBagInfo implements IRedBagInfo {

                /**
                 * Constructs a new RedBagInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IRedBagInfo);

                /** RedBagInfo redbagType. */
                public redbagType: number;

                /**
                 * Creates a new RedBagInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns RedBagInfo instance
                 */
                public static create(properties?: tencent.im.msg.IRedBagInfo): tencent.im.msg.RedBagInfo;

                /**
                 * Encodes the specified RedBagInfo message. Does not implicitly {@link tencent.im.msg.RedBagInfo.verify|verify} messages.
                 * @param message RedBagInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IRedBagInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified RedBagInfo message, length delimited. Does not implicitly {@link tencent.im.msg.RedBagInfo.verify|verify} messages.
                 * @param message RedBagInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IRedBagInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a RedBagInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns RedBagInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.RedBagInfo;

                /**
                 * Decodes a RedBagInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns RedBagInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.RedBagInfo;

                /**
                 * Verifies a RedBagInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a RedBagInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns RedBagInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.RedBagInfo;

                /**
                 * Creates a plain object from a RedBagInfo message. Also converts values to other types if specified.
                 * @param message RedBagInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.RedBagInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this RedBagInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for RedBagInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a LowVersionTips. */
            interface ILowVersionTips {

                /** LowVersionTips uint32BusinessId */
                uint32BusinessId?: (number|null);

                /** LowVersionTips uint32SessionType */
                uint32SessionType?: (number|null);

                /** LowVersionTips uint64SessionUin */
                uint64SessionUin?: (number|Long|null);

                /** LowVersionTips uint64SenderUin */
                uint64SenderUin?: (number|Long|null);

                /** LowVersionTips strText */
                strText?: (string|null);
            }

            /** Represents a LowVersionTips. */
            class LowVersionTips implements ILowVersionTips {

                /**
                 * Constructs a new LowVersionTips.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ILowVersionTips);

                /** LowVersionTips uint32BusinessId. */
                public uint32BusinessId: number;

                /** LowVersionTips uint32SessionType. */
                public uint32SessionType: number;

                /** LowVersionTips uint64SessionUin. */
                public uint64SessionUin: (number|Long);

                /** LowVersionTips uint64SenderUin. */
                public uint64SenderUin: (number|Long);

                /** LowVersionTips strText. */
                public strText: string;

                /**
                 * Creates a new LowVersionTips instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns LowVersionTips instance
                 */
                public static create(properties?: tencent.im.msg.ILowVersionTips): tencent.im.msg.LowVersionTips;

                /**
                 * Encodes the specified LowVersionTips message. Does not implicitly {@link tencent.im.msg.LowVersionTips.verify|verify} messages.
                 * @param message LowVersionTips message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ILowVersionTips, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified LowVersionTips message, length delimited. Does not implicitly {@link tencent.im.msg.LowVersionTips.verify|verify} messages.
                 * @param message LowVersionTips message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ILowVersionTips, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a LowVersionTips message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns LowVersionTips
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.LowVersionTips;

                /**
                 * Decodes a LowVersionTips message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns LowVersionTips
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.LowVersionTips;

                /**
                 * Verifies a LowVersionTips message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a LowVersionTips message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns LowVersionTips
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.LowVersionTips;

                /**
                 * Creates a plain object from a LowVersionTips message. Also converts values to other types if specified.
                 * @param message LowVersionTips
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.LowVersionTips, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this LowVersionTips to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for LowVersionTips
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace LowVersionTips {

                /** EBusinessID enum. */
                enum EBusinessID {
                    EBusinessID_ConfScheduleMsg = 1,
                    EBusinessID_DingDongMsg = 2
                }

                /** EChatType enum. */
                enum EChatType {
                    CF_UnknownChatType = -1,
                    CF_BuddyChatType = 0,
                    CF_GroupChatType = 1,
                    CF_TempChatType = 2,
                    CF_DiscussChatType = 3
                }
            }

            /** Properties of a NearByMessageType. */
            interface INearByMessageType {

                /** NearByMessageType uint32Type */
                uint32Type?: (number|null);

                /** NearByMessageType uint32IdentifyType */
                uint32IdentifyType?: (number|null);
            }

            /** Represents a NearByMessageType. */
            class NearByMessageType implements INearByMessageType {

                /**
                 * Constructs a new NearByMessageType.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.INearByMessageType);

                /** NearByMessageType uint32Type. */
                public uint32Type: number;

                /** NearByMessageType uint32IdentifyType. */
                public uint32IdentifyType: number;

                /**
                 * Creates a new NearByMessageType instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns NearByMessageType instance
                 */
                public static create(properties?: tencent.im.msg.INearByMessageType): tencent.im.msg.NearByMessageType;

                /**
                 * Encodes the specified NearByMessageType message. Does not implicitly {@link tencent.im.msg.NearByMessageType.verify|verify} messages.
                 * @param message NearByMessageType message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.INearByMessageType, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified NearByMessageType message, length delimited. Does not implicitly {@link tencent.im.msg.NearByMessageType.verify|verify} messages.
                 * @param message NearByMessageType message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.INearByMessageType, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a NearByMessageType message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns NearByMessageType
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.NearByMessageType;

                /**
                 * Decodes a NearByMessageType message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns NearByMessageType
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.NearByMessageType;

                /**
                 * Verifies a NearByMessageType message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a NearByMessageType message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns NearByMessageType
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.NearByMessageType;

                /**
                 * Creates a plain object from a NearByMessageType message. Also converts values to other types if specified.
                 * @param message NearByMessageType
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.NearByMessageType, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this NearByMessageType to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for NearByMessageType
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace NearByMessageType {

                /** ENearByMsgType enum. */
                enum ENearByMsgType {
                    ETypeNormal = 0,
                    ETypeClearingText = 1,
                    ETypeClearingImg = 2
                }

                /** EIdentifyType enum. */
                enum EIdentifyType {
                    ETypeDefault = 0,
                    ETypeIdentify = 1
                }
            }

            /** Properties of a CustomElem. */
            interface ICustomElem {

                /** CustomElem bytesDesc */
                bytesDesc?: (Uint8Array|null);

                /** CustomElem bytesData */
                bytesData?: (Uint8Array|null);

                /** CustomElem enumType */
                enumType?: (tencent.im.msg.CustomElem.DataType|null);

                /** CustomElem bytesExt */
                bytesExt?: (Uint8Array|null);

                /** CustomElem bytesSound */
                bytesSound?: (Uint8Array|null);
            }

            /** Represents a CustomElem. */
            class CustomElem implements ICustomElem {

                /**
                 * Constructs a new CustomElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ICustomElem);

                /** CustomElem bytesDesc. */
                public bytesDesc: Uint8Array;

                /** CustomElem bytesData. */
                public bytesData: Uint8Array;

                /** CustomElem enumType. */
                public enumType: tencent.im.msg.CustomElem.DataType;

                /** CustomElem bytesExt. */
                public bytesExt: Uint8Array;

                /** CustomElem bytesSound. */
                public bytesSound: Uint8Array;

                /**
                 * Creates a new CustomElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns CustomElem instance
                 */
                public static create(properties?: tencent.im.msg.ICustomElem): tencent.im.msg.CustomElem;

                /**
                 * Encodes the specified CustomElem message. Does not implicitly {@link tencent.im.msg.CustomElem.verify|verify} messages.
                 * @param message CustomElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ICustomElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified CustomElem message, length delimited. Does not implicitly {@link tencent.im.msg.CustomElem.verify|verify} messages.
                 * @param message CustomElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ICustomElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a CustomElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns CustomElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.CustomElem;

                /**
                 * Decodes a CustomElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns CustomElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.CustomElem;

                /**
                 * Verifies a CustomElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a CustomElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns CustomElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.CustomElem;

                /**
                 * Creates a plain object from a CustomElem message. Also converts values to other types if specified.
                 * @param message CustomElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.CustomElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this CustomElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for CustomElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace CustomElem {

                /** DataType enum. */
                enum DataType {
                    DataType_Text = 1,
                    DataType_Bin = 2
                }
            }

            /** Properties of a LocationInfo. */
            interface ILocationInfo {

                /** LocationInfo doubleLongitude */
                doubleLongitude?: (number|null);

                /** LocationInfo doubleLatitude */
                doubleLatitude?: (number|null);

                /** LocationInfo bytesDesc */
                bytesDesc?: (Uint8Array|null);
            }

            /** Represents a LocationInfo. */
            class LocationInfo implements ILocationInfo {

                /**
                 * Constructs a new LocationInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ILocationInfo);

                /** LocationInfo doubleLongitude. */
                public doubleLongitude: number;

                /** LocationInfo doubleLatitude. */
                public doubleLatitude: number;

                /** LocationInfo bytesDesc. */
                public bytesDesc: Uint8Array;

                /**
                 * Creates a new LocationInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns LocationInfo instance
                 */
                public static create(properties?: tencent.im.msg.ILocationInfo): tencent.im.msg.LocationInfo;

                /**
                 * Encodes the specified LocationInfo message. Does not implicitly {@link tencent.im.msg.LocationInfo.verify|verify} messages.
                 * @param message LocationInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ILocationInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified LocationInfo message, length delimited. Does not implicitly {@link tencent.im.msg.LocationInfo.verify|verify} messages.
                 * @param message LocationInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ILocationInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a LocationInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns LocationInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.LocationInfo;

                /**
                 * Decodes a LocationInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns LocationInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.LocationInfo;

                /**
                 * Verifies a LocationInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a LocationInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns LocationInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.LocationInfo;

                /**
                 * Creates a plain object from a LocationInfo message. Also converts values to other types if specified.
                 * @param message LocationInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.LocationInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this LocationInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for LocationInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a PubAccInfo. */
            interface IPubAccInfo {

                /** PubAccInfo uint32IsInterNum */
                uint32IsInterNum?: (number|null);

                /** PubAccInfo stringMsgTemplateId */
                stringMsgTemplateId?: (string|null);

                /** PubAccInfo stringLongMsgUrl */
                stringLongMsgUrl?: (string|null);

                /** PubAccInfo bytesDownloadKey */
                bytesDownloadKey?: (Uint8Array|null);
            }

            /** Represents a PubAccInfo. */
            class PubAccInfo implements IPubAccInfo {

                /**
                 * Constructs a new PubAccInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IPubAccInfo);

                /** PubAccInfo uint32IsInterNum. */
                public uint32IsInterNum: number;

                /** PubAccInfo stringMsgTemplateId. */
                public stringMsgTemplateId: string;

                /** PubAccInfo stringLongMsgUrl. */
                public stringLongMsgUrl: string;

                /** PubAccInfo bytesDownloadKey. */
                public bytesDownloadKey: Uint8Array;

                /**
                 * Creates a new PubAccInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns PubAccInfo instance
                 */
                public static create(properties?: tencent.im.msg.IPubAccInfo): tencent.im.msg.PubAccInfo;

                /**
                 * Encodes the specified PubAccInfo message. Does not implicitly {@link tencent.im.msg.PubAccInfo.verify|verify} messages.
                 * @param message PubAccInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IPubAccInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified PubAccInfo message, length delimited. Does not implicitly {@link tencent.im.msg.PubAccInfo.verify|verify} messages.
                 * @param message PubAccInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IPubAccInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a PubAccInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns PubAccInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.PubAccInfo;

                /**
                 * Decodes a PubAccInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns PubAccInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.PubAccInfo;

                /**
                 * Verifies a PubAccInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a PubAccInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns PubAccInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.PubAccInfo;

                /**
                 * Creates a plain object from a PubAccInfo message. Also converts values to other types if specified.
                 * @param message PubAccInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.PubAccInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this PubAccInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for PubAccInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a SmallEmoji. */
            interface ISmallEmoji {

                /** SmallEmoji packIdSum */
                packIdSum?: (number|null);

                /** SmallEmoji imageType */
                imageType?: (number|null);
            }

            /** Represents a SmallEmoji. */
            class SmallEmoji implements ISmallEmoji {

                /**
                 * Constructs a new SmallEmoji.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ISmallEmoji);

                /** SmallEmoji packIdSum. */
                public packIdSum: number;

                /** SmallEmoji imageType. */
                public imageType: number;

                /**
                 * Creates a new SmallEmoji instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SmallEmoji instance
                 */
                public static create(properties?: tencent.im.msg.ISmallEmoji): tencent.im.msg.SmallEmoji;

                /**
                 * Encodes the specified SmallEmoji message. Does not implicitly {@link tencent.im.msg.SmallEmoji.verify|verify} messages.
                 * @param message SmallEmoji message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ISmallEmoji, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SmallEmoji message, length delimited. Does not implicitly {@link tencent.im.msg.SmallEmoji.verify|verify} messages.
                 * @param message SmallEmoji message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ISmallEmoji, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SmallEmoji message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SmallEmoji
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.SmallEmoji;

                /**
                 * Decodes a SmallEmoji message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SmallEmoji
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.SmallEmoji;

                /**
                 * Verifies a SmallEmoji message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SmallEmoji message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SmallEmoji
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.SmallEmoji;

                /**
                 * Creates a plain object from a SmallEmoji message. Also converts values to other types if specified.
                 * @param message SmallEmoji
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.SmallEmoji, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SmallEmoji to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SmallEmoji
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a FSJMessageElem. */
            interface IFSJMessageElem {

                /** FSJMessageElem uint32MsgType */
                uint32MsgType?: (number|null);
            }

            /** Represents a FSJMessageElem. */
            class FSJMessageElem implements IFSJMessageElem {

                /**
                 * Constructs a new FSJMessageElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IFSJMessageElem);

                /** FSJMessageElem uint32MsgType. */
                public uint32MsgType: number;

                /**
                 * Creates a new FSJMessageElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns FSJMessageElem instance
                 */
                public static create(properties?: tencent.im.msg.IFSJMessageElem): tencent.im.msg.FSJMessageElem;

                /**
                 * Encodes the specified FSJMessageElem message. Does not implicitly {@link tencent.im.msg.FSJMessageElem.verify|verify} messages.
                 * @param message FSJMessageElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IFSJMessageElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified FSJMessageElem message, length delimited. Does not implicitly {@link tencent.im.msg.FSJMessageElem.verify|verify} messages.
                 * @param message FSJMessageElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IFSJMessageElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a FSJMessageElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns FSJMessageElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.FSJMessageElem;

                /**
                 * Decodes a FSJMessageElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns FSJMessageElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.FSJMessageElem;

                /**
                 * Verifies a FSJMessageElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a FSJMessageElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns FSJMessageElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.FSJMessageElem;

                /**
                 * Creates a plain object from a FSJMessageElem message. Also converts values to other types if specified.
                 * @param message FSJMessageElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.FSJMessageElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this FSJMessageElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for FSJMessageElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace FSJMessageElem {

                /** EFSJMessageType enum. */
                enum EFSJMessageType {
                    ETypeNormal = 0,
                    ETypeHotChatFlashPic = 1
                }
            }

            /** Properties of an ArkAppElem. */
            interface IArkAppElem {

                /** ArkAppElem appName */
                appName?: (string|null);

                /** ArkAppElem minVersion */
                minVersion?: (string|null);

                /** ArkAppElem xmlTemplate */
                xmlTemplate?: (string|null);

                /** ArkAppElem bytesData */
                bytesData?: (Uint8Array|null);
            }

            /** Represents an ArkAppElem. */
            class ArkAppElem implements IArkAppElem {

                /**
                 * Constructs a new ArkAppElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IArkAppElem);

                /** ArkAppElem appName. */
                public appName: string;

                /** ArkAppElem minVersion. */
                public minVersion: string;

                /** ArkAppElem xmlTemplate. */
                public xmlTemplate: string;

                /** ArkAppElem bytesData. */
                public bytesData: Uint8Array;

                /**
                 * Creates a new ArkAppElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ArkAppElem instance
                 */
                public static create(properties?: tencent.im.msg.IArkAppElem): tencent.im.msg.ArkAppElem;

                /**
                 * Encodes the specified ArkAppElem message. Does not implicitly {@link tencent.im.msg.ArkAppElem.verify|verify} messages.
                 * @param message ArkAppElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IArkAppElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ArkAppElem message, length delimited. Does not implicitly {@link tencent.im.msg.ArkAppElem.verify|verify} messages.
                 * @param message ArkAppElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IArkAppElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an ArkAppElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ArkAppElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.ArkAppElem;

                /**
                 * Decodes an ArkAppElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ArkAppElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.ArkAppElem;

                /**
                 * Verifies an ArkAppElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an ArkAppElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ArkAppElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.ArkAppElem;

                /**
                 * Creates a plain object from an ArkAppElem message. Also converts values to other types if specified.
                 * @param message ArkAppElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.ArkAppElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ArkAppElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ArkAppElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a LightAppElem. */
            interface ILightAppElem {

                /** LightAppElem bytesData */
                bytesData?: (Uint8Array|null);

                /** LightAppElem bytesMsgResid */
                bytesMsgResid?: (Uint8Array|null);
            }

            /** Represents a LightAppElem. */
            class LightAppElem implements ILightAppElem {

                /**
                 * Constructs a new LightAppElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ILightAppElem);

                /** LightAppElem bytesData. */
                public bytesData: Uint8Array;

                /** LightAppElem bytesMsgResid. */
                public bytesMsgResid: Uint8Array;

                /**
                 * Creates a new LightAppElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns LightAppElem instance
                 */
                public static create(properties?: tencent.im.msg.ILightAppElem): tencent.im.msg.LightAppElem;

                /**
                 * Encodes the specified LightAppElem message. Does not implicitly {@link tencent.im.msg.LightAppElem.verify|verify} messages.
                 * @param message LightAppElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ILightAppElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified LightAppElem message, length delimited. Does not implicitly {@link tencent.im.msg.LightAppElem.verify|verify} messages.
                 * @param message LightAppElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ILightAppElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a LightAppElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns LightAppElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.LightAppElem;

                /**
                 * Decodes a LightAppElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns LightAppElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.LightAppElem;

                /**
                 * Verifies a LightAppElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a LightAppElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns LightAppElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.LightAppElem;

                /**
                 * Creates a plain object from a LightAppElem message. Also converts values to other types if specified.
                 * @param message LightAppElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.LightAppElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this LightAppElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for LightAppElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GeneralFlags. */
            interface IGeneralFlags {

                /** GeneralFlags uint32BubbleDiyTextId */
                uint32BubbleDiyTextId?: (number|null);

                /** GeneralFlags uint32GroupFlagNew */
                uint32GroupFlagNew?: (number|null);

                /** GeneralFlags uint64Uin */
                uint64Uin?: (number|Long|null);

                /** GeneralFlags bytesRpId */
                bytesRpId?: (Uint8Array|null);

                /** GeneralFlags uint32PrpFold */
                uint32PrpFold?: (number|null);

                /** GeneralFlags longTextFlag */
                longTextFlag?: (number|null);

                /** GeneralFlags longTextResid */
                longTextResid?: (Uint8Array|null);

                /** GeneralFlags uint32GroupType */
                uint32GroupType?: (number|null);

                /** GeneralFlags uint32ToUinFlag */
                uint32ToUinFlag?: (number|null);

                /** GeneralFlags uint32GlamourLevel */
                uint32GlamourLevel?: (number|null);

                /** GeneralFlags uint32MemberLevel */
                uint32MemberLevel?: (number|null);

                /** GeneralFlags uint64GroupRankSeq */
                uint64GroupRankSeq?: (number|Long|null);

                /** GeneralFlags uint32OlympicTorch */
                uint32OlympicTorch?: (number|null);

                /** GeneralFlags babyqGuideMsgCookie */
                babyqGuideMsgCookie?: (Uint8Array|null);

                /** GeneralFlags uin32ExpertFlag */
                uin32ExpertFlag?: (number|null);

                /** GeneralFlags uint32BubbleSubId */
                uint32BubbleSubId?: (number|null);

                /** GeneralFlags uint64PendantId */
                uint64PendantId?: (number|Long|null);

                /** GeneralFlags bytesRpIndex */
                bytesRpIndex?: (Uint8Array|null);

                /** GeneralFlags bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);
            }

            /** Represents a GeneralFlags. */
            class GeneralFlags implements IGeneralFlags {

                /**
                 * Constructs a new GeneralFlags.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IGeneralFlags);

                /** GeneralFlags uint32BubbleDiyTextId. */
                public uint32BubbleDiyTextId: number;

                /** GeneralFlags uint32GroupFlagNew. */
                public uint32GroupFlagNew: number;

                /** GeneralFlags uint64Uin. */
                public uint64Uin: (number|Long);

                /** GeneralFlags bytesRpId. */
                public bytesRpId: Uint8Array;

                /** GeneralFlags uint32PrpFold. */
                public uint32PrpFold: number;

                /** GeneralFlags longTextFlag. */
                public longTextFlag: number;

                /** GeneralFlags longTextResid. */
                public longTextResid: Uint8Array;

                /** GeneralFlags uint32GroupType. */
                public uint32GroupType: number;

                /** GeneralFlags uint32ToUinFlag. */
                public uint32ToUinFlag: number;

                /** GeneralFlags uint32GlamourLevel. */
                public uint32GlamourLevel: number;

                /** GeneralFlags uint32MemberLevel. */
                public uint32MemberLevel: number;

                /** GeneralFlags uint64GroupRankSeq. */
                public uint64GroupRankSeq: (number|Long);

                /** GeneralFlags uint32OlympicTorch. */
                public uint32OlympicTorch: number;

                /** GeneralFlags babyqGuideMsgCookie. */
                public babyqGuideMsgCookie: Uint8Array;

                /** GeneralFlags uin32ExpertFlag. */
                public uin32ExpertFlag: number;

                /** GeneralFlags uint32BubbleSubId. */
                public uint32BubbleSubId: number;

                /** GeneralFlags uint64PendantId. */
                public uint64PendantId: (number|Long);

                /** GeneralFlags bytesRpIndex. */
                public bytesRpIndex: Uint8Array;

                /** GeneralFlags bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /**
                 * Creates a new GeneralFlags instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GeneralFlags instance
                 */
                public static create(properties?: tencent.im.msg.IGeneralFlags): tencent.im.msg.GeneralFlags;

                /**
                 * Encodes the specified GeneralFlags message. Does not implicitly {@link tencent.im.msg.GeneralFlags.verify|verify} messages.
                 * @param message GeneralFlags message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IGeneralFlags, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GeneralFlags message, length delimited. Does not implicitly {@link tencent.im.msg.GeneralFlags.verify|verify} messages.
                 * @param message GeneralFlags message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IGeneralFlags, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GeneralFlags message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GeneralFlags
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.GeneralFlags;

                /**
                 * Decodes a GeneralFlags message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GeneralFlags
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.GeneralFlags;

                /**
                 * Verifies a GeneralFlags message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GeneralFlags message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GeneralFlags
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.GeneralFlags;

                /**
                 * Creates a plain object from a GeneralFlags message. Also converts values to other types if specified.
                 * @param message GeneralFlags
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.GeneralFlags, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GeneralFlags to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GeneralFlags
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a DeliverGiftMsg. */
            interface IDeliverGiftMsg {

                /** DeliverGiftMsg bytesGrayTipContent */
                bytesGrayTipContent?: (Uint8Array|null);

                /** DeliverGiftMsg uint32AnimationPackageId */
                uint32AnimationPackageId?: (number|null);

                /** DeliverGiftMsg bytesAnimationPackageUrlA */
                bytesAnimationPackageUrlA?: (Uint8Array|null);

                /** DeliverGiftMsg bytesAnimationPackageUrlI */
                bytesAnimationPackageUrlI?: (Uint8Array|null);

                /** DeliverGiftMsg bytesRemindBrief */
                bytesRemindBrief?: (Uint8Array|null);

                /** DeliverGiftMsg uint32GiftId */
                uint32GiftId?: (number|null);

                /** DeliverGiftMsg uint32GiftCount */
                uint32GiftCount?: (number|null);

                /** DeliverGiftMsg bytesAnimationBrief */
                bytesAnimationBrief?: (Uint8Array|null);

                /** DeliverGiftMsg uint64SenderUin */
                uint64SenderUin?: (number|Long|null);

                /** DeliverGiftMsg uint64ReceiverUin */
                uint64ReceiverUin?: (number|Long|null);

                /** DeliverGiftMsg bytesStmessageTitle */
                bytesStmessageTitle?: (Uint8Array|null);

                /** DeliverGiftMsg bytesStmessageSubtitle */
                bytesStmessageSubtitle?: (Uint8Array|null);

                /** DeliverGiftMsg bytesStmessageMessage */
                bytesStmessageMessage?: (Uint8Array|null);

                /** DeliverGiftMsg uint32StmessageGiftpicid */
                uint32StmessageGiftpicid?: (number|null);

                /** DeliverGiftMsg bytesStmessageComefrom */
                bytesStmessageComefrom?: (Uint8Array|null);

                /** DeliverGiftMsg uint32StmessageExflag */
                uint32StmessageExflag?: (number|null);

                /** DeliverGiftMsg bytesToAllGiftId */
                bytesToAllGiftId?: (Uint8Array|null);

                /** DeliverGiftMsg bytesComefromLink */
                bytesComefromLink?: (Uint8Array|null);

                /** DeliverGiftMsg bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);

                /** DeliverGiftMsg bytesReceiverName */
                bytesReceiverName?: (Uint8Array|null);

                /** DeliverGiftMsg bytesReceiverPic */
                bytesReceiverPic?: (Uint8Array|null);

                /** DeliverGiftMsg bytesStmessageGifturl */
                bytesStmessageGifturl?: (Uint8Array|null);
            }

            /** Represents a DeliverGiftMsg. */
            class DeliverGiftMsg implements IDeliverGiftMsg {

                /**
                 * Constructs a new DeliverGiftMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IDeliverGiftMsg);

                /** DeliverGiftMsg bytesGrayTipContent. */
                public bytesGrayTipContent: Uint8Array;

                /** DeliverGiftMsg uint32AnimationPackageId. */
                public uint32AnimationPackageId: number;

                /** DeliverGiftMsg bytesAnimationPackageUrlA. */
                public bytesAnimationPackageUrlA: Uint8Array;

                /** DeliverGiftMsg bytesAnimationPackageUrlI. */
                public bytesAnimationPackageUrlI: Uint8Array;

                /** DeliverGiftMsg bytesRemindBrief. */
                public bytesRemindBrief: Uint8Array;

                /** DeliverGiftMsg uint32GiftId. */
                public uint32GiftId: number;

                /** DeliverGiftMsg uint32GiftCount. */
                public uint32GiftCount: number;

                /** DeliverGiftMsg bytesAnimationBrief. */
                public bytesAnimationBrief: Uint8Array;

                /** DeliverGiftMsg uint64SenderUin. */
                public uint64SenderUin: (number|Long);

                /** DeliverGiftMsg uint64ReceiverUin. */
                public uint64ReceiverUin: (number|Long);

                /** DeliverGiftMsg bytesStmessageTitle. */
                public bytesStmessageTitle: Uint8Array;

                /** DeliverGiftMsg bytesStmessageSubtitle. */
                public bytesStmessageSubtitle: Uint8Array;

                /** DeliverGiftMsg bytesStmessageMessage. */
                public bytesStmessageMessage: Uint8Array;

                /** DeliverGiftMsg uint32StmessageGiftpicid. */
                public uint32StmessageGiftpicid: number;

                /** DeliverGiftMsg bytesStmessageComefrom. */
                public bytesStmessageComefrom: Uint8Array;

                /** DeliverGiftMsg uint32StmessageExflag. */
                public uint32StmessageExflag: number;

                /** DeliverGiftMsg bytesToAllGiftId. */
                public bytesToAllGiftId: Uint8Array;

                /** DeliverGiftMsg bytesComefromLink. */
                public bytesComefromLink: Uint8Array;

                /** DeliverGiftMsg bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /** DeliverGiftMsg bytesReceiverName. */
                public bytesReceiverName: Uint8Array;

                /** DeliverGiftMsg bytesReceiverPic. */
                public bytesReceiverPic: Uint8Array;

                /** DeliverGiftMsg bytesStmessageGifturl. */
                public bytesStmessageGifturl: Uint8Array;

                /**
                 * Creates a new DeliverGiftMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns DeliverGiftMsg instance
                 */
                public static create(properties?: tencent.im.msg.IDeliverGiftMsg): tencent.im.msg.DeliverGiftMsg;

                /**
                 * Encodes the specified DeliverGiftMsg message. Does not implicitly {@link tencent.im.msg.DeliverGiftMsg.verify|verify} messages.
                 * @param message DeliverGiftMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IDeliverGiftMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified DeliverGiftMsg message, length delimited. Does not implicitly {@link tencent.im.msg.DeliverGiftMsg.verify|verify} messages.
                 * @param message DeliverGiftMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IDeliverGiftMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a DeliverGiftMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns DeliverGiftMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.DeliverGiftMsg;

                /**
                 * Decodes a DeliverGiftMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns DeliverGiftMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.DeliverGiftMsg;

                /**
                 * Verifies a DeliverGiftMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a DeliverGiftMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns DeliverGiftMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.DeliverGiftMsg;

                /**
                 * Creates a plain object from a DeliverGiftMsg message. Also converts values to other types if specified.
                 * @param message DeliverGiftMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.DeliverGiftMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this DeliverGiftMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for DeliverGiftMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a BitAppMsg. */
            interface IBitAppMsg {

                /** BitAppMsg bytesBuf */
                bytesBuf?: (Uint8Array|null);
            }

            /** Represents a BitAppMsg. */
            class BitAppMsg implements IBitAppMsg {

                /**
                 * Constructs a new BitAppMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IBitAppMsg);

                /** BitAppMsg bytesBuf. */
                public bytesBuf: Uint8Array;

                /**
                 * Creates a new BitAppMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns BitAppMsg instance
                 */
                public static create(properties?: tencent.im.msg.IBitAppMsg): tencent.im.msg.BitAppMsg;

                /**
                 * Encodes the specified BitAppMsg message. Does not implicitly {@link tencent.im.msg.BitAppMsg.verify|verify} messages.
                 * @param message BitAppMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IBitAppMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified BitAppMsg message, length delimited. Does not implicitly {@link tencent.im.msg.BitAppMsg.verify|verify} messages.
                 * @param message BitAppMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IBitAppMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a BitAppMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns BitAppMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.BitAppMsg;

                /**
                 * Decodes a BitAppMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns BitAppMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.BitAppMsg;

                /**
                 * Verifies a BitAppMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a BitAppMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns BitAppMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.BitAppMsg;

                /**
                 * Creates a plain object from a BitAppMsg message. Also converts values to other types if specified.
                 * @param message BitAppMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.BitAppMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this BitAppMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for BitAppMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of an OpenQQData. */
            interface IOpenQQData {

                /** OpenQQData bytesCarQqData */
                bytesCarQqData?: (Uint8Array|null);
            }

            /** Represents an OpenQQData. */
            class OpenQQData implements IOpenQQData {

                /**
                 * Constructs a new OpenQQData.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IOpenQQData);

                /** OpenQQData bytesCarQqData. */
                public bytesCarQqData: Uint8Array;

                /**
                 * Creates a new OpenQQData instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns OpenQQData instance
                 */
                public static create(properties?: tencent.im.msg.IOpenQQData): tencent.im.msg.OpenQQData;

                /**
                 * Encodes the specified OpenQQData message. Does not implicitly {@link tencent.im.msg.OpenQQData.verify|verify} messages.
                 * @param message OpenQQData message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IOpenQQData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified OpenQQData message, length delimited. Does not implicitly {@link tencent.im.msg.OpenQQData.verify|verify} messages.
                 * @param message OpenQQData message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IOpenQQData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an OpenQQData message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns OpenQQData
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.OpenQQData;

                /**
                 * Decodes an OpenQQData message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns OpenQQData
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.OpenQQData;

                /**
                 * Verifies an OpenQQData message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an OpenQQData message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns OpenQQData
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.OpenQQData;

                /**
                 * Creates a plain object from an OpenQQData message. Also converts values to other types if specified.
                 * @param message OpenQQData
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.OpenQQData, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this OpenQQData to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for OpenQQData
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a BlessingMessage. */
            interface IBlessingMessage {

                /** BlessingMessage uint32MsgType */
                uint32MsgType?: (number|null);

                /** BlessingMessage uint32ExFlag */
                uint32ExFlag?: (number|null);
            }

            /** Represents a BlessingMessage. */
            class BlessingMessage implements IBlessingMessage {

                /**
                 * Constructs a new BlessingMessage.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IBlessingMessage);

                /** BlessingMessage uint32MsgType. */
                public uint32MsgType: number;

                /** BlessingMessage uint32ExFlag. */
                public uint32ExFlag: number;

                /**
                 * Creates a new BlessingMessage instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns BlessingMessage instance
                 */
                public static create(properties?: tencent.im.msg.IBlessingMessage): tencent.im.msg.BlessingMessage;

                /**
                 * Encodes the specified BlessingMessage message. Does not implicitly {@link tencent.im.msg.BlessingMessage.verify|verify} messages.
                 * @param message BlessingMessage message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IBlessingMessage, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified BlessingMessage message, length delimited. Does not implicitly {@link tencent.im.msg.BlessingMessage.verify|verify} messages.
                 * @param message BlessingMessage message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IBlessingMessage, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a BlessingMessage message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns BlessingMessage
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.BlessingMessage;

                /**
                 * Decodes a BlessingMessage message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns BlessingMessage
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.BlessingMessage;

                /**
                 * Verifies a BlessingMessage message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a BlessingMessage message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns BlessingMessage
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.BlessingMessage;

                /**
                 * Creates a plain object from a BlessingMessage message. Also converts values to other types if specified.
                 * @param message BlessingMessage
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.BlessingMessage, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this BlessingMessage to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for BlessingMessage
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace BlessingMessage {

                /** BlessingMessageType enum. */
                enum BlessingMessageType {
                    ETypeNormal = 0,
                    ETypeBlessing = 1
                }
            }

            /** Properties of a SourceMsg. */
            interface ISourceMsg {

                /** SourceMsg uint32OrigSeqs */
                uint32OrigSeqs?: (number[]|null);

                /** SourceMsg uint64SenderUin */
                uint64SenderUin?: (number|Long|null);

                /** SourceMsg uint32Time */
                uint32Time?: (number|null);

                /** SourceMsg uint32Flag */
                uint32Flag?: (number|null);

                /** SourceMsg elems */
                elems?: (tencent.im.msg.IElem[]|null);

                /** SourceMsg uint32Type */
                uint32Type?: (number|null);

                /** SourceMsg bytesRichMsg */
                bytesRichMsg?: (Uint8Array|null);

                /** SourceMsg bytesPbReserve */
                bytesPbReserve?: (Uint8Array|null);

                /** SourceMsg bytesSrcMsg */
                bytesSrcMsg?: (Uint8Array|null);

                /** SourceMsg uint64ToUin */
                uint64ToUin?: (number|Long|null);

                /** SourceMsg bytesTroopName */
                bytesTroopName?: (Uint8Array|null);
            }

            /** Represents a SourceMsg. */
            class SourceMsg implements ISourceMsg {

                /**
                 * Constructs a new SourceMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.ISourceMsg);

                /** SourceMsg uint32OrigSeqs. */
                public uint32OrigSeqs: number[];

                /** SourceMsg uint64SenderUin. */
                public uint64SenderUin: (number|Long);

                /** SourceMsg uint32Time. */
                public uint32Time: number;

                /** SourceMsg uint32Flag. */
                public uint32Flag: number;

                /** SourceMsg elems. */
                public elems: tencent.im.msg.IElem[];

                /** SourceMsg uint32Type. */
                public uint32Type: number;

                /** SourceMsg bytesRichMsg. */
                public bytesRichMsg: Uint8Array;

                /** SourceMsg bytesPbReserve. */
                public bytesPbReserve: Uint8Array;

                /** SourceMsg bytesSrcMsg. */
                public bytesSrcMsg: Uint8Array;

                /** SourceMsg uint64ToUin. */
                public uint64ToUin: (number|Long);

                /** SourceMsg bytesTroopName. */
                public bytesTroopName: Uint8Array;

                /**
                 * Creates a new SourceMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns SourceMsg instance
                 */
                public static create(properties?: tencent.im.msg.ISourceMsg): tencent.im.msg.SourceMsg;

                /**
                 * Encodes the specified SourceMsg message. Does not implicitly {@link tencent.im.msg.SourceMsg.verify|verify} messages.
                 * @param message SourceMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.ISourceMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified SourceMsg message, length delimited. Does not implicitly {@link tencent.im.msg.SourceMsg.verify|verify} messages.
                 * @param message SourceMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.ISourceMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a SourceMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns SourceMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.SourceMsg;

                /**
                 * Decodes a SourceMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns SourceMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.SourceMsg;

                /**
                 * Verifies a SourceMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a SourceMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns SourceMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.SourceMsg;

                /**
                 * Creates a plain object from a SourceMsg message. Also converts values to other types if specified.
                 * @param message SourceMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.SourceMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this SourceMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for SourceMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a WorkflowNotifyMsg. */
            interface IWorkflowNotifyMsg {

                /** WorkflowNotifyMsg bytesExtMsg */
                bytesExtMsg?: (Uint8Array|null);

                /** WorkflowNotifyMsg uint64CreateUin */
                uint64CreateUin?: (number|Long|null);
            }

            /** Represents a WorkflowNotifyMsg. */
            class WorkflowNotifyMsg implements IWorkflowNotifyMsg {

                /**
                 * Constructs a new WorkflowNotifyMsg.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IWorkflowNotifyMsg);

                /** WorkflowNotifyMsg bytesExtMsg. */
                public bytesExtMsg: Uint8Array;

                /** WorkflowNotifyMsg uint64CreateUin. */
                public uint64CreateUin: (number|Long);

                /**
                 * Creates a new WorkflowNotifyMsg instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns WorkflowNotifyMsg instance
                 */
                public static create(properties?: tencent.im.msg.IWorkflowNotifyMsg): tencent.im.msg.WorkflowNotifyMsg;

                /**
                 * Encodes the specified WorkflowNotifyMsg message. Does not implicitly {@link tencent.im.msg.WorkflowNotifyMsg.verify|verify} messages.
                 * @param message WorkflowNotifyMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IWorkflowNotifyMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified WorkflowNotifyMsg message, length delimited. Does not implicitly {@link tencent.im.msg.WorkflowNotifyMsg.verify|verify} messages.
                 * @param message WorkflowNotifyMsg message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IWorkflowNotifyMsg, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a WorkflowNotifyMsg message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns WorkflowNotifyMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.WorkflowNotifyMsg;

                /**
                 * Decodes a WorkflowNotifyMsg message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns WorkflowNotifyMsg
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.WorkflowNotifyMsg;

                /**
                 * Verifies a WorkflowNotifyMsg message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a WorkflowNotifyMsg message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns WorkflowNotifyMsg
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.WorkflowNotifyMsg;

                /**
                 * Creates a plain object from a WorkflowNotifyMsg message. Also converts values to other types if specified.
                 * @param message WorkflowNotifyMsg
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.WorkflowNotifyMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this WorkflowNotifyMsg to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for WorkflowNotifyMsg
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a PatsElem. */
            interface IPatsElem {

                /** PatsElem uint32PatType */
                uint32PatType?: (number|null);

                /** PatsElem uint32PatCount */
                uint32PatCount?: (number|null);
            }

            /** Represents a PatsElem. */
            class PatsElem implements IPatsElem {

                /**
                 * Constructs a new PatsElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IPatsElem);

                /** PatsElem uint32PatType. */
                public uint32PatType: number;

                /** PatsElem uint32PatCount. */
                public uint32PatCount: number;

                /**
                 * Creates a new PatsElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns PatsElem instance
                 */
                public static create(properties?: tencent.im.msg.IPatsElem): tencent.im.msg.PatsElem;

                /**
                 * Encodes the specified PatsElem message. Does not implicitly {@link tencent.im.msg.PatsElem.verify|verify} messages.
                 * @param message PatsElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IPatsElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified PatsElem message, length delimited. Does not implicitly {@link tencent.im.msg.PatsElem.verify|verify} messages.
                 * @param message PatsElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IPatsElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a PatsElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns PatsElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.PatsElem;

                /**
                 * Decodes a PatsElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns PatsElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.PatsElem;

                /**
                 * Verifies a PatsElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a PatsElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns PatsElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.PatsElem;

                /**
                 * Creates a plain object from a PatsElem message. Also converts values to other types if specified.
                 * @param message PatsElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.PatsElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this PatsElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for PatsElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a GroupPostElem. */
            interface IGroupPostElem {

                /** GroupPostElem uint32TransType */
                uint32TransType?: (number|null);

                /** GroupPostElem bytesTransMsg */
                bytesTransMsg?: (Uint8Array|null);
            }

            /** Represents a GroupPostElem. */
            class GroupPostElem implements IGroupPostElem {

                /**
                 * Constructs a new GroupPostElem.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IGroupPostElem);

                /** GroupPostElem uint32TransType. */
                public uint32TransType: number;

                /** GroupPostElem bytesTransMsg. */
                public bytesTransMsg: Uint8Array;

                /**
                 * Creates a new GroupPostElem instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns GroupPostElem instance
                 */
                public static create(properties?: tencent.im.msg.IGroupPostElem): tencent.im.msg.GroupPostElem;

                /**
                 * Encodes the specified GroupPostElem message. Does not implicitly {@link tencent.im.msg.GroupPostElem.verify|verify} messages.
                 * @param message GroupPostElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IGroupPostElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified GroupPostElem message, length delimited. Does not implicitly {@link tencent.im.msg.GroupPostElem.verify|verify} messages.
                 * @param message GroupPostElem message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IGroupPostElem, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a GroupPostElem message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns GroupPostElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.GroupPostElem;

                /**
                 * Decodes a GroupPostElem message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns GroupPostElem
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.GroupPostElem;

                /**
                 * Verifies a GroupPostElem message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a GroupPostElem message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns GroupPostElem
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.GroupPostElem;

                /**
                 * Creates a plain object from a GroupPostElem message. Also converts values to other types if specified.
                 * @param message GroupPostElem
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.GroupPostElem, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this GroupPostElem to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for GroupPostElem
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a EIMInfo. */
            interface IEIMInfo {

                /** EIMInfo uint64RootId */
                uint64RootId?: (number|Long|null);

                /** EIMInfo uint32Flag */
                uint32Flag?: (number|null);
            }

            /** Represents a EIMInfo. */
            class EIMInfo implements IEIMInfo {

                /**
                 * Constructs a new EIMInfo.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: tencent.im.msg.IEIMInfo);

                /** EIMInfo uint64RootId. */
                public uint64RootId: (number|Long);

                /** EIMInfo uint32Flag. */
                public uint32Flag: number;

                /**
                 * Creates a new EIMInfo instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns EIMInfo instance
                 */
                public static create(properties?: tencent.im.msg.IEIMInfo): tencent.im.msg.EIMInfo;

                /**
                 * Encodes the specified EIMInfo message. Does not implicitly {@link tencent.im.msg.EIMInfo.verify|verify} messages.
                 * @param message EIMInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: tencent.im.msg.IEIMInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified EIMInfo message, length delimited. Does not implicitly {@link tencent.im.msg.EIMInfo.verify|verify} messages.
                 * @param message EIMInfo message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: tencent.im.msg.IEIMInfo, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a EIMInfo message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns EIMInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): tencent.im.msg.EIMInfo;

                /**
                 * Decodes a EIMInfo message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns EIMInfo
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): tencent.im.msg.EIMInfo;

                /**
                 * Verifies a EIMInfo message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a EIMInfo message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns EIMInfo
                 */
                public static fromObject(object: { [k: string]: any }): tencent.im.msg.EIMInfo;

                /**
                 * Creates a plain object from a EIMInfo message. Also converts values to other types if specified.
                 * @param message EIMInfo
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: tencent.im.msg.EIMInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this EIMInfo to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for EIMInfo
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }
    }
}
