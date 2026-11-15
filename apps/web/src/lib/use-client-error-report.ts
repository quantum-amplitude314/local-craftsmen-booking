"use client";

import { useEffect } from "react";
import { reportClientError } from "@/app/client-error-actions";
import packageJson from "../../package.json";

/** The release this browser runs; an old tab keeps reporting its own after a deploy. */
const release = `v${packageJson.version}`;

/**
 * Sends an error that reached an error boundary to the server log. An error with a `digest` came
 * from the server, which logged it already.
 */
export const useClientErrorReport = (error: Error & { digest?: string }) => {
  useEffect(() => {
    const { digest, message, stack } = error;
    if (digest) return;
    void reportClientError({ message, stack, path: window.location.pathname, release });
  }, [error]);
};
