import { Account, contract, Contract, GlobalState, uint64 } from "@algorandfoundation/algorand-typescript";

@contract({ name: "waypoint-router", avmVersion: 11 })
export class WaypointRouter extends Contract {
  admin_account = GlobalState<Account>();
  treasury_account = GlobalState<Account>();
  fee_bps = GlobalState<uint64>();
  app_paused = GlobalState<boolean>();
  creation_fee_algos = GlobalState<uint64>();
  min_duration = GlobalState<uint64>();
  max_duration = GlobalState<uint64>();
  contract_version = GlobalState<uint64>();
}
