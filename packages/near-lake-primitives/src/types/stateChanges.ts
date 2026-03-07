import { StateChangeWithCauseView } from './core/types';
import { AccessKey } from './receipts';

/**
 * This structure is almost an identical copy of the `StateChangeWithCauseView` from [near-primitives](https://github.com/near/nearcore/tree/master/core/primitives) with a propagated additional field `affectedAccountId`.
 */
export class StateChange {

    constructor(
        /**
         * Returns the `cause` of the `StateChange`.
         */
        readonly cause: StateChangeCause,

        /**
         * Returns the `value` of the `StateChange`.
         */
        readonly value: StateChangeValue) { }

    /**
     * Returns the account id of the `StateChange`.
     */
    get affectedAccountId(): string {
        return this.value.accountId;
    }

    /**
     * Returns the `StateChange` from the `StateChangeWithCauseView`. Created for backward compatibility.
     */
    static fromStateChangeView(stateChangeView: StateChangeWithCauseView) {
        let { cause, value } = stateChangeView;
        return new StateChange(cause, value)
    }
}

export type TransactionProcessingCause = { txHash: string };
export type ActionReceiptProcessingStartedCause = { receiptHash: string }
export type ActionReceiptGasRewardCause = { receiptHash: string }
export type ReceiptProcessingCause = { receiptHash: string }
export type PostponedReceiptCause = { receiptHash: string }

export type StateChangeCause =
    'NotWritableToDisk' |
    'InitialState' |
    TransactionProcessingCause |
    ActionReceiptProcessingStartedCause |
    ActionReceiptGasRewardCause |
    ReceiptProcessingCause |
    PostponedReceiptCause |
    'UpdatedDelayedReceipts' |
    'ValidatorAccountsUpdate' |
    'Migration' |
    'Resharding'

export class AccountUpdateValue {
    constructor(readonly accountId: string, readonly account: Account) { }
}
export class AccountDeletionValue {
    constructor(readonly accountId: string) { }
}

export class AccountKeyUpdateValue {
    constructor(readonly accountId: string, readonly publicKey: string, readonly accessKey: AccessKey) { }
}

export class AccessKeyDeletionValue {
    constructor(readonly accountId: string, readonly publicKey: string) { }
}

export class DataUpdateValue {
    constructor(readonly accountId: string, readonly key: Uint8Array, readonly value: Uint8Array) { }
}

export class DataDeletionValue {
    constructor(readonly accountId: string, readonly key: Uint8Array) { }
}

export class ContractCodeUpdateValue {
    constructor(readonly accountId: string, readonly code: Uint8Array) { }
}

export class ContractCodeDeletionValue {
    constructor(readonly accountId: string) { }
}

export type StateChangeValue = AccountUpdateValue | AccountDeletionValue | AccountKeyUpdateValue | AccessKeyDeletionValue | DataUpdateValue | DataDeletionValue | ContractCodeUpdateValue | ContractCodeDeletionValue

export class Account {
    constructor(readonly amount: number, readonly locked: number, readonly codeHash: string, readonly storageUsage: number, readonly storagePaidAt: number) { }
}
