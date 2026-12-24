import type { LearnerProfile, MatchResult, PeerLearner } from '../types'

export function matchPeers(profile: LearnerProfile, peers: PeerLearner[]): MatchResult[] {
  return peers
    .map((peer) => {
      const reasons: string[] = []
      let score = 0

      if (peer.proficiency === profile.proficiency) {
        score += 4
        reasons.push(`Same proficiency: ${peer.proficiency}`)
      } else {
        score += 1
        reasons.push(`Nearby level: ${peer.proficiency}`)
      }

      const shared = peer.interests.filter((interest) => profile.interests.includes(interest))
      if (shared.length > 0) {
        score += shared.length * 2
        reasons.push(`Shared interests: ${shared.join(', ')}`)
      }

      if (peer.ageRange === profile.ageRange) {
        score += 2
        reasons.push(`Similar age range: ${peer.ageRange}`)
      }

      if (peer.country !== profile.country) {
        score += 2
        reasons.push(`Global connection: ${peer.country}`)
      } else {
        reasons.push(`Same country: ${peer.country}`)
      }

      if (peer.timeZone === profile.timeZone) {
        score += 1
        reasons.push('Same time zone, easier scheduling')
      }

      return { peer, score, reasons }
    })
    .sort((a, b) => b.score - a.score)
}
