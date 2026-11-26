// Public quiz: no sign-in required.
//
// The quiz collects phone number + consent as part of its own flow
// (see the "phone" step in components/quiz/quiz.tsx).
//
// To re-enable Google sign-in later, restore the auth gate by importing
// SignIn / PhoneConsent and the Supabase server client, then checking the
// user + profile before rendering QuizApp. Those components are kept in
// src/components/auth/ for that purpose.
import { QuizApp } from "@/components/quiz/quiz-app";

export default function StartPage() {
  return <QuizApp />;
}
