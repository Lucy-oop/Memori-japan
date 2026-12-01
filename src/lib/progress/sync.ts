"use client";
// Loads every store that writes through the outbox (each registers its lane),
// so a flush started on any screen can send everything that's waiting.
import "./archiveStore";
import "./grammarStore";
import "./store";
import "./weekTestStore";

export { setSyncUser, startSync, subscribeSync, type SyncStatus } from "./outbox";
