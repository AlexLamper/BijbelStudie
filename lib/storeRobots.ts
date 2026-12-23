/**
 * The accounts Google's own crawlers make when a build is uploaded to Play
 * (pre-launch report and app review): "firstnamelastname.12345@gmail.com" on
 * Android, or an address at cloudtestlabaccounts.com. They are real sign-ins,
 * so they are never blocked (the review has to be able to log in). They are
 * only left out of the admin figures and the engagement mail.
 */
const ROBOT_GMAIL = /^[a-z]{6,}\.\d{5}@gmail\.com$/;
const TEST_LAB = /@cloudtestlabaccounts\.com$/;

export function isStoreRobot(user: { email?: string | null; signupPlatform?: string | null }): boolean {
  const email = (user.email ?? "").trim().toLowerCase();
  return TEST_LAB.test(email) || (user.signupPlatform === "android" && ROBOT_GMAIL.test(email));
}

/** The same test as a User query that matches everyone who is not a robot. */
export const NOT_STORE_ROBOT: Record<string, unknown> = {
  $nor: [{ email: TEST_LAB }, { signupPlatform: "android", email: ROBOT_GMAIL }],
};
