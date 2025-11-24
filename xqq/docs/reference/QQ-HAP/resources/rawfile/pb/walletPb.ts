import * as WalletPb from './wallet_pb_all';

export import GetFaceTokenReq = WalletPb.trpc.qwallet.regbind.GetFaceTokenReq;
export import GetFaceTokenRsp = WalletPb.trpc.qwallet.regbind.GetFaceTokenRsp;

export import ProxyReq = WalletPb.trpc.qpay.gateway.ProxyReq;
export import ProxyRsp = WalletPb.trpc.qpay.gateway.ProxyRsp;
export import TransInfo = WalletPb.trpc.qpay.gateway.TransInfo;
export import ErrDetail = WalletPb.trpc.qpay.gateway.ErrDetail;
export import ButtonInfo = WalletPb.trpc.qpay.gateway.ButtonInfo;
export import IButtonInfo = WalletPb.trpc.qpay.gateway.IButtonInfo;

export import OriginCgiReq = WalletPb.trpc.qpay.gateway.OriginCgiReq;