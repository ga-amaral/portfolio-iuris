"use client";

import * as React from "react";
import { pushDataLayer } from "@/lib/analytics";

/**
 * Link do WhatsApp com o mesmo evento do CTA da home:
 * pushDataLayer({ event: "whatsapp_click", link_location }).
 */
export function WhatsAppLink({
  linkLocation,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { linkLocation: string }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        pushDataLayer({ event: "whatsapp_click", link_location: linkLocation });
        props.onClick?.(e);
      }}
    />
  );
}
