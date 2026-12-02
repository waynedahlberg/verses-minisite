"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  MESSAGE_MAX,
  canSend,
  contactTopics,
  isEmailValid,
  messageState,
} from "@/lib/contact-form";

const linkClass =
  "text-muted-foreground transition-colors hover:text-foreground";

export function ContactDialog({
  children,
}: {
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const count = messageState(message);
  const emailValid = isEmailValid(email);
  const ready = canSend({ topic, email, message });

  function reset() {
    setTopic("");
    setEmail("");
    setMessage("");
    setSent(false);
  }

  function openDialog() {
    setOpen(true);
  }

  const trigger =
    children == null ? (
      <button type="button" className={`${linkClass} touch-manipulation`} onClick={openDialog}>
        Contact
      </button>
    ) : (
      <span className="inline-flex" onClick={openDialog}>
        {children}
      </span>
    );

  return (
    <>
      {trigger}
      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) reset();
        }}
      >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Get in touch</DialogTitle>
          <DialogDescription>
            {sent
              ? "Thanks. This preview keeps the note on this page and does not send it anywhere."
              : "Report a bug, suggest a feature, or share your ideas."}
          </DialogDescription>
        </DialogHeader>
        {sent ? (
          <Button type="button" onClick={() => setOpen(false)}>
            Close
          </Button>
        ) : (
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (!ready) return;
              setSent(true);
            }}
          >
            <Field>
              <FieldLabel>Topic</FieldLabel>
              <Select value={topic} onValueChange={setTopic}>
                <SelectTrigger placeholder="Select one" className="w-full" />
                <SelectContent>
                  {contactTopics.map((item, index) => (
                    <SelectItem key={item.value} index={index} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field data-invalid={!emailValid || undefined}>
              <FieldLabel htmlFor="contact-email">Email address</FieldLabel>
              <Input
                id="contact-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                placeholder="you@example.com"
                aria-invalid={!emailValid || undefined}
                onChange={(event) => setEmail(event.target.value)}
              />
              <FieldDescription>
                Optional. Include it if you want a response.
              </FieldDescription>
              {!emailValid && <FieldError>Enter a valid email address.</FieldError>}
            </Field>
            <Field data-invalid={count.over || undefined}>
              <FieldLabel htmlFor="contact-message">Message</FieldLabel>
              <Textarea
                id="contact-message"
                value={message}
                aria-invalid={count.over || undefined}
                onChange={(event) => setMessage(event.target.value)}
              />
              <p
                aria-live="polite"
                className={
                  count.over
                    ? "text-caption text-destructive"
                    : "text-caption text-muted-foreground"
                }
              >
                {count.count}/{MESSAGE_MAX}
              </p>
              {count.over && (
                <FieldError>{MESSAGE_MAX} characters maximum.</FieldError>
              )}
            </Field>
            <Button type="submit" disabled={!ready}>
              Send message
            </Button>
          </form>
        )}
      </DialogContent>
      </Dialog>
    </>
  );
}
