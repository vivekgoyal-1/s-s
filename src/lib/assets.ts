/**
 * Asset manifest — the couple's real, web-optimized footage.
 * Every clip is silent H.264 (faststart) except `filmFull`, which carries sound.
 * `portrait` clips are 9:16; the rest are 16:9.
 */
export type MediaClip = {
  src: string;
  poster: string;
  portrait: boolean;
  hasAudio?: boolean;
};

export const media = {
  /** Illustrated portrait of Sweety & Shyam with a bouquet (9:16) */
  couple: { src: "/videos/couple.mp4", poster: "/posters/couple.jpg", portrait: true },
  /** The couple in full wedding attire, exchanging the jaimala (9:16) */
  ceremony: { src: "/videos/ceremony.mp4", poster: "/posters/ceremony.jpg", portrait: true },
  /** The S✶S hero card — "22 June 2026 · RTC Palace" (9:16) */
  cardHero: { src: "/videos/card-hero.mp4", poster: "/posters/card-hero.jpg", portrait: true },
  /** Gold-floral "Sweety & Shyam" card on marble (9:16) */
  cardFloral: { src: "/videos/card-floral.mp4", poster: "/posters/card-floral.jpg", portrait: true },
  /** "The Goyal Family cordially invites you" (9:16) */
  familyInvite: { src: "/videos/family-invite.mp4", poster: "/posters/family-invite.jpg", portrait: true },
  /** "Seeking Your Gracious Presence — Sh. Radhey Shyam & Sh. Ramesh Kumar Goyal" (9:16) */
  blessings: { src: "/videos/special-invite.mp4", poster: "/posters/special-invite.jpg", portrait: true },
  /** Blessings card amid courtyard lanterns (9:16) */
  blessingsLantern: { src: "/videos/blessings-lantern.mp4", poster: "/posters/blessings-lantern.jpg", portrait: true },
  /** Chaak Bhaat card in a sunlit courtyard (9:16) */
  chaakBhaat: { src: "/videos/chaak-bhaat.mp4", poster: "/posters/chaak-bhaat.jpg", portrait: true },
  /** "Special Invitation From Muskan & Vandana…" (9:16) */
  specialInvite: { src: "/videos/blessings.mp4", poster: "/posters/blessings.jpg", portrait: true },

  /** Rajasthani palace courtyard with falling gold petals (16:9) */
  palaceCourtyard: { src: "/videos/palace-courtyard.mp4", poster: "/posters/palace-courtyard.jpg", portrait: false },
  /** Palace facade at golden hour with ॐ (16:9) */
  palaceFacade: { src: "/videos/palace-facade.mp4", poster: "/posters/palace-facade.jpg", portrait: false },
  /** Embossed S✶S monogram, letterpress macro (16:9) */
  monogram: { src: "/videos/monogram.mp4", poster: "/posters/monogram.jpg", portrait: false },
  /** "Sweety Weds Shyam" embossed card with both families (16:9) */
  unfolds: { src: "/videos/unfolds.mp4", poster: "/posters/unfolds.jpg", portrait: false },

  /** The complete invitation film, with soundtrack (9:16) */
  filmFull: { src: "/videos/film-full.mp4", poster: "/posters/film-full.jpg", portrait: true, hasAudio: true },
} satisfies Record<string, MediaClip>;

export type MediaKey = keyof typeof media;

export const cardImages = {
  invitation: "/images/card-invitation.jpg",
  functions: "/images/card-functions.jpg",
};

export const soundtrack = "/audio/raanjhanaa.mp3";
