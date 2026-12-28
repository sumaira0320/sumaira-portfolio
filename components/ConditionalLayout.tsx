"use client";

import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { EmailFloat } from "./EmailFloat";

export function ConditionalNavbar() {
  return <Navbar />;
}

export function ConditionalEmailFloat() {
  return <EmailFloat />;
}

export function ConditionalFooter() {
  return <Footer />;
}
