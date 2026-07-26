# Workflow Review: vague_prompt vs. specific_prompt

Comparing the vague_prompt and specific_prompt branches shows a clear shift from a loosely defined, hand-built form experience to a more structured and testable implementation. The earlier branch centered on a settings page with manual state handling and ad-hoc validation rules. The specific_prompt branch improves that approach by introducing react-hook-form with Zod validation, making the form logic easier to reason about and less likely to drift over time.

## Correctness

The specific_prompt implementation is more reliable because validation is defined once in a schema and then applied consistently across the form. This reduces the chance of mismatched rules between fields and makes it easier to enforce expectations such as required values, a well-formed email, and password strength. The branch also adds a confirm-password check and a submit success state, which creates a clearer feedback loop for users. In contrast, the vague_prompt version relied on custom component state and manually coded checks, which are more error-prone and harder to maintain.

## Accessibility

The specific_prompt branch is stronger from an accessibility perspective because it uses proper label associations through htmlFor and id attributes, rather than relying only on visual text or generic wrappers. The form is also easier to navigate with assistive technology because each field has a clear accessible name and the validation messages are directly tied to their controls. This makes the form more usable for keyboard and screen-reader users. The earlier branch was functional but less explicit about semantic structure.

## Edge Cases

The specific_prompt branch handles several important edge cases more deliberately. Empty submissions are blocked with clear error messages, invalid emails are rejected before submission, password complexity is enforced, and password mismatch is surfaced immediately. It also avoids ambiguous selectors in testing by keeping field labels explicit and predictable. These checks make the experience more robust for common failure cases while reducing the chance of silent user confusion.

## Review Effort

Review effort for the specific_prompt branch is moderate and worthwhile. The change is focused, but it introduces a small amount of new dependency surface and test infrastructure. However, the payoff is significant: the form logic is easier to read, the validation is centralized, and the behavior is easier to verify. For a pull request review, the main thing to confirm is that the validation messages and rules align with product expectations, but the overall change is straightforward to review and low risk.
