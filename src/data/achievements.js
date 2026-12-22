// The section stays hidden while both lists are empty.
// Entry shape: { title, issuer, date, description, link }
// `link` is optional (credential or certificate URL). "" hides the button.
export const achievements = []

export const certifications = []

export const hasAchievements = achievements.length + certifications.length > 0
