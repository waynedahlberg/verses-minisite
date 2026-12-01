export const MESSAGE_MAX = 240;

export const contactTopics = [
  { value: "issue", label: "Report issue" },
  { value: "feature", label: "Request a Feature" },
  { value: "feedback", label: "General Feedback" },
] as const;

export function messageState(value: string) {
  const count = value.length;
  return { count, over: count > MESSAGE_MAX };
}

export function isEmailValid(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function canSend(input: { topic: string; email: string; message: string }) {
  return (
    input.topic.length > 0 &&
    input.message.trim().length > 0 &&
    !messageState(input.message).over &&
    isEmailValid(input.email)
  );
}
