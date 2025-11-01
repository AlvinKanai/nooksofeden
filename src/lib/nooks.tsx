// lib/nooks.tsx
import type { ReactNode } from "react";

export type Nook = {
  id: string;
  title: string;
  description: string;
  tocIds: { intro: string; content: string; book: string };
  heroMedia: ReactNode;
  gallery: ReactNode;
  introBody: ReactNode;
  contentBody: ReactNode;
  review: {
    text: string;
    name: string;
    role: string;
    avatarUrl: string;
  };
};

export const NOOKS: Record<string, Nook> = {
  // -------------------------
  // SHANGWE
  // -------------------------
  shangwe: {
    id: "shangwe",
    title: "Shangwe (Joy)",
    description:
      "A restorative nook for rest and renewal. Suited for quiet pauses, relaxation, and joyful unwinding.",
    tocIds: {
      intro: "shangwe-introduction",
      content: "shangwe-content",
      book: "shangwe-book",
    },
    heroMedia: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <video
          src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803829/Playdate_-_Made_with_Clipchamp_sourxu.mp4"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          width={300}
          height={200}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428728/DSC06677_lxgheo.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    gallery: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428950/DSC06666_q0kaj6.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428728/DSC06581_h4v8bj.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    introBody: (
      <p className="text-sm lg:text-lg lg:w-2/3">
        Shangwe, meaning “Joy” in Swahili, is a sanctuary designed for those
        moments when the soul seeks rest and rejuvenation. This nook invites you
        to step away from the hustle and bustle of daily life and immerse
        yourself in an atmosphere of tranquility and delight…
      </p>
    ),
    contentBody: (
      <div className="text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4">
        <p>
          The Shangwe nook is thoughtfully equipped with a range of amenities
          designed to enhance your experience of rest and renewal…
        </p>
        <p>
          Bathed in soft, warm light and adorned with soothing natural tones,
          Shangwe exudes a sense of calm that encourages relaxation and joyful
          unwinding…
        </p>
        <p>
          In Shangwe, joy is found in the simplicity of being present. It’s a
          space that nurtures the heart and soothes the mind…
        </p>
      </div>
    ),
    review: {
      text: "Shangwe provided the perfect escape from my busy schedule. The serene environment allowed me to relax and recharge, and I left feeling truly joyful and refreshed.",
      name: "Michael Were",
      role: "Wellness Coach, Nairobi Kenya",
      avatarUrl:
        "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543894/38086167_8600477_rfit6h.jpg",
    },
  },

  // -------------------------
  // TUMAINI
  // -------------------------
  tumaini: {
    id: "tumaini",
    title: "Tumaini (Hope)",
    description:
      "A dedicated space for personal therapy sessions and coaching. Encourages safe, open, and transformative conversations.",
    tocIds: {
      intro: "tumaini-introduction",
      content: "tumaini-content",
      book: "tumaini-book",
    },
    heroMedia: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <video
          src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803805/Tumaini_-_Made_with_Clipchamp_2_jokk5x.mp4"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          width={300}
          height={200}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428958/DSC02306_dks6lt.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    gallery: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428963/DSC02329_sve2if.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428958/DSC02403_lphtyw.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    introBody: (
      <p className="text-sm lg:text-lg lg:w-2/3">
        Tumaini, meaning “Hope” in Swahili, is a sanctuary designed to nurture
        the soul and foster personal growth. This thoughtfully curated nook
        provides a tranquil environment where individuals can engage in therapy
        sessions or coaching conversations with a sense of safety and openness.
      </p>
    ),
    contentBody: (
      <div className="text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4">
        <p>
          The Tumaini nook is designed to create a warm and inviting atmosphere
          that encourages introspection and meaningful dialogue. Soft, natural
          lighting and comfortable seating set the tone for a calming
          experience…
        </p>
        <p>
          Equipped with essential amenities such as soundproofing for privacy,
          Tumaini ensures conversations remain confidential and uninterrupted…
        </p>
        <p>
          Whether you're seeking a quiet place for self-reflection or a
          supportive environment for professional guidance, Tumaini offers the
          perfect setting…
        </p>
      </div>
    ),
    review: {
      text: "Tumaini's peaceful ambiance and comfortable setting made it easy to open up and engage in meaningful conversations. I left each session feeling hopeful and empowered.",
      name: "Emily Rotich",
      role: "Accountant, Nairobi Kenya.",
      avatarUrl:
        "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543878/8734_nz9w5i.jpg",
    },
  },

  // -------------------------
  // MWANGA
  // -------------------------
  mwanga: {
    id: "mwanga",
    title: "Mwanga (Light)",
    description:
      "A bright and uplifting nook that sparks creativity and clarity. Perfect for journaling, planning, or reflection, Mwanga inspires fresh ideas and mindful moments.",
    tocIds: {
      intro: "mwanga-introduction",
      content: "mwanga-content",
      book: "mwanga-book",
    },
    heroMedia: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <video
          src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803779/Amani_-_Made_with_Clipchamp_1_wa9rzn.mp4"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          width={300}
          height={200}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428815/DSC06683_vfjnim.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    gallery: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428894/DSC06624_es1fxt.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428733/DSC06629_tec6rb.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    introBody: (
      <p className="text-sm lg:text-lg lg:w-2/3">
        Mwanga, meaning "Light" in Swahili, is a nook designed to illuminate
        your mind and spirit. This bright and airy space is filled with natural
        light, creating an uplifting atmosphere that encourages creativity and
        clarity…
      </p>
    ),
    contentBody: (
      <div className="text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4">
        <p>
          Each space tells its own story, and Mwanga, meaning “Light” in
          Swahili, is where illumination meets serenity…
        </p>
        <p>
          Soft daylight pours gently through wide windows, casting golden warmth
          across minimalist, calming interiors…
        </p>
        <p>
          This nook is ideal for moments when your mind seeks openness and
          direction… perfect space for journaling, creative planning, or
          envisioning new beginnings…
        </p>
        <p>
          In Mwanga, stillness feels radiant… clarity often begins with light,
          and that light, when nurtured, becomes insight.
        </p>
      </div>
    ),
    review: {
      text: "Mwanga instantly sparked my creativity, the natural light, calm energy, and open feel made it easy to brainstorm freely and bring my ideas to life with a clear, refreshed mind.",
      name: "Hellen Wairimu",
      role: "UX Designer, Nairobi Kenya",
      avatarUrl:
        "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761423601/2148440619_ygx4tr.jpg",
    },
  },

  // -------------------------
  // IMANI
  // -------------------------
  imani: {
    id: "imani",
    title: "Imani (Faith)",
    description:
      "A nurturing nook that grounds and reassures. Ideal for reflection and self-discovery, Imani encourages openness, inner balance, and mindful planning for a centered mind.",
    tocIds: {
      intro: "imani-introduction",
      content: "imani-content",
      book: "imani-book",
    },
    heroMedia: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <video
          src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761804716/Kitchen_-_Made_with_Clipchamp_2_qpzmug.mp4"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          width={300}
          height={200}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428837/DSC06562_y8l5py.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    gallery: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428837/DSC06562_y8l5py.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428725/DSC06679_tlgy2a.jpg"
          alt="Nook Image"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    introBody: (
      <p className="text-sm lg:text-lg lg:w-2/3">
        Imani, meaning "Faith" in Swahili, is a nook designed to nurture your
        inner beliefs and spiritual well-being… offering a serene environment
        for meditation, prayer, or quiet reflection…
      </p>
    ),
    contentBody: (
      <div className="text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4">
        <p>
          Every space carries its own intention, and Imani, meaning “Faith” in
          Swahili, was created as a gentle haven for spiritual grounding and
          inner strength…
        </p>
        <p>
          Bathed in soft light and surrounded by calming décor, Imani creates an
          atmosphere that invites quiet surrender and deep reflection…
        </p>
        <p>
          Imani is best suited for moments of spiritual connection, reflection,
          journaling, and prayer…
        </p>
        <p>
          Here, faith becomes more than a word. It becomes an experience —
          gentle, grounding, and alive within you.
        </p>
      </div>
    ),
    review: {
      text: "The quiet warmth of the space invited reflection and gratitude, allowing me to leave grounded and spiritually refreshed.",
      name: "Lydia Nekesa",
      role: "Teacher, Nairobi Kenya.",
      avatarUrl:
        "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543861/2149157617_cnvdge.jpg",
    },
  },

  // -------------------------
  // COZY LOUNGE
  // -------------------------
  "cozy-lounge": {
    id: "cozy-lounge",
    title: "The Cozy Lounge",
    description:
      "A warm reception space for comfort and ease. Settle in, unwind, and gently transition into your chosen nook.",
    tocIds: {
      intro: "cozy-introduction",
      content: "cozy-content",
      book: "cozy-book",
    },
    heroMedia: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <video
          src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803833/Cozy_Lounge_-_Made_with_Clipchamp_1_qbdtw6.mp4"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          width={300}
          height={200}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428941/DSC06711_gkp5ot.jpg"
          alt="Cozy Lounge"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    gallery: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761429010/DSC06739_xh4jed.jpg"
          alt="Cozy Lounge"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428813/DSC06696_bb0jvd.jpg"
          alt="Cozy Lounge"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    introBody: (
      <div className="text-sm lg:text-lg lg:w-2/3">
        <p>
          The Cozy Lounge is your welcoming haven, a space designed to envelop
          you in warmth and tranquility as you prepare to embark on your
          personal journey within our nooks…
        </p>
        <p>
          Furnished with plush seating, soft lighting, and soothing decor, the
          Cozy Lounge invites you to relax and center yourself…
        </p>
      </div>
    ),
    contentBody: (
      <div className="text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4">
        <p>
          As you await your session, the Cozy Lounge offers a sanctuary where
          you can let go of daily stresses and prepare your mind and spirit…
        </p>
        <p>
          As you step in, you are greeted by soft lighting, comfortable seating,
          and a soothing ambiance that immediately puts you at ease…
        </p>
        <p>
          This is a sanctuary to breathe, reflect, and center yourself before
          entering your chosen nook…
        </p>
        <p>
          Here, the pace slows down… ensuring every step of your journey is
          marked by comfort, care, and peace.
        </p>
      </div>
    ),
    review: {
      text: "The Cozy Lounge provided the perfect environment for me to relax and prepare for my session. The warm ambiance and comfortable seating made me feel right at home.",
      name: "Justus Mwangi",
      role: "Doctor, Nairobi Kenya",
      avatarUrl:
        "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543861/78434_efbuse.jpg",
    },
  },

  // -------------------------
  // BARAKA
  // -------------------------
  baraka: {
    id: "baraka",
    title: "Baraka (Blessing)",
    description:
      "A bold yet serene space with a masculine touch, designed for focus and strength. Perfect for deep work, strategic planning, or creative exploration.",
    tocIds: {
      intro: "baraka-introduction",
      content: "baraka-content",
      book: "baraka-book",
    },
    heroMedia: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <video
          src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803808/Baraka_-_Made_with_Clipchamp_dwxmxk.mp4"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          width={300}
          height={200}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428810/DSC06547_jfjw4g.jpg"
          alt="Baraka Nook"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    gallery: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428887/DSC06648_y4k7rd.jpg"
          alt="Baraka Nook"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428811/DSC06552_tmmh8f.jpg"
          alt="Baraka Nook"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    introBody: (
      <p className="text-sm lg:text-lg lg:w-2/3">
        Baraka, meaning "Blessing" in Swahili, is a nook that embodies strength,
        focus, and purposeful energy. Designed for channeling power and clarity
        with a bold yet serene ambiance…
      </p>
    ),
    contentBody: (
      <div className="text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4">
        <p>
          Baraka… created for those seeking focus, strength, and a sense of
          grounded purpose. This space embodies quiet power…
        </p>
        <p>
          A blend of earthy tones, textured finishes, and natural light inspires
          confidence and composure—ideal for deep work, strategic thinking, and
          creative breakthroughs…
        </p>
        <p>
          Best suited for focused work, planning, journaling, and goal setting.
          Every element supports flow and concentration…
        </p>
        <p>
          Step into Baraka and allow its grounding energy to remind you that
          true productivity begins with presence.
        </p>
      </div>
    ),
    review: {
      text: "Baraka gave me the focus and clarity I’ve been missing. The space feels powerful yet calming, helping me organize my thoughts and plan with a renewed sense of direction and confidence.",
      name: "James Mwangi",
      role: "Entrepreneur, Nairobi Kenya.",
      avatarUrl:
        "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543861/52081_frziwm.jpg",
    },
  },

  // -------------------------
  // AMANI
  // -------------------------
  amani: {
    id: "amani",
    title: "Amani (Peace)",
    description:
      "A soothing sanctuary that embodies calm. Restful space for quiet work, relaxation, or peaceful concentration—promoting tranquility and focus.",
    tocIds: {
      intro: "amani-introduction",
      content: "amani-content",
      book: "amani-book",
    },
    heroMedia: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <video
          src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803784/Mwanga_-_Made_with_Clipchamp_st0o6m.mp4"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          width={300}
          height={200}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761542950/DSC06639_wlbith.jpg"
          alt="Amani Nook"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    gallery: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428898/DSC06636_znes9h.jpg"
          alt="Amani Nook"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761542954/DSC06622_xb57hl.jpg"
          alt="Amani Nook"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    introBody: (
      <p className="text-sm lg:text-lg lg:w-2/3">
        Amani, meaning "Peace" in Swahili, is a tranquil nook designed to
        provide a serene escape from the hustle and bustle of daily life…
      </p>
    ),
    contentBody: (
      <div className="text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4">
        <p>
          Amani was created especially for those moments when life feels a
          little too loud—a personal refuge where the world slows down…
        </p>
        <p>
          Warm, natural tones and minimal décor create a quiet simplicity that
          instantly puts your mind at ease…
        </p>
        <p>
          Best for planning, focused work, creativity, or relaxation—setting
          intentions, mapping ideas, writing, meditating, or resting…
        </p>
        <p>
          Here, peace becomes personal. It meets you the moment you step inside.
        </p>
      </div>
    ),
    review: {
      text: "Amani gave me the quiet focus I didn’t know I needed. The peaceful atmosphere helped me slow down, organize my thoughts, and find fresh inspiration for my next project.",
      name: "Mary Smith",
      role: "Freelance Writer, Nairobi Kenya.",
      avatarUrl:
        "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543889/african-young-woman-png-transparent-happy-face-portrait-cut-out_th9v2e.jpg",
    },
  },

  // -------------------------
  // ADDITIONAL AMENITIES
  // -------------------------
  "additional-amenities": {
    id: "additional-amenities",
    title: "Additional Amenities",
    description:
      "A range of thoughtful amenities designed to enhance your experience and provide the perfect environment for both work and leisure.",
    tocIds: {
      intro: "amenities-introduction",
      content: "amenities-content",
      book: "amenities-book",
    },
    heroMedia: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <video
          src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803826/Kitchen_-_Made_with_Clipchamp_1_crhxwl.mp4"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          width={300}
          height={200}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453322/Outdoor_sitting_kvtsnn.jpg"
          alt="Amenities"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    // Gallery can be video + image too (ReactNode)
    gallery: (
      <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
        <video
          src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761804181/Outdoor_-_Made_with_Clipchamp_k4qmyk.mp4"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          width={300}
          height={200}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428965/DSC02373_we4u8t.jpg"
          alt="Amenities"
          className="w-full object-cover rounded-xl h-48 lg:h-96"
          loading="lazy"
        />
      </div>
    ),
    introBody: (
      <div className="text-sm lg:text-lg lg:w-2/3">
        Welcome to Nooks of Eden, where we redefine the concept of personal and
        professional spaces. Our additional amenities are thoughtfully designed
        to cater to your diverse needs—whether you're seeking a quiet retreat
        for focused work or a serene environment for relaxation and
        rejuvenation…
      </div>
    ),
    contentBody: (
      <div className="text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4">
        <p>Our additional amenities include:</p>
        <ul className="list-disc list-inside">
          <li>
            High-Speed Wi-Fi: Reliable and fast internet access for remote work
            or streaming.
          </li>
          <li>
            Cozy Reading Corners: Comfortable reading nooks for relaxation and
            contemplation.
          </li>
          <li>
            Refreshment Stations: Complimentary beverages and snacks to keep you
            energized.
          </li>
          <li>
            Outdoor Spaces: Landscaped areas for a leisurely stroll or outdoor
            work sessions.
          </li>
          <li>
            Kitchen Access: Fully equipped kitchens to prepare your own meals
            and snacks.
          </li>
        </ul>
        <p>
          Our amenities complement your experience at Nooks of Eden—quiet spaces
          to focus, cozy corners to unwind, and convenient facilities to elevate
          your stay.
        </p>
      </div>
    ),
    review: {
      text: "I loved the extra touches at Nooks of Eden—the kitchen access was convenient, the coffee and tea station refreshing, and the outdoor lounge the perfect spot to unwind and reflect.",
      name: "Lydia Chepkorir",
      role: "Content Creator, Nairobi Kenya.",
      avatarUrl:
        "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543876/74492_h3rkgx.jpg",
    },
  },
};

export const NOOK_IDS = Object.keys(NOOKS);
