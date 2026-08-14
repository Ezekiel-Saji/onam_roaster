# Onam Unfiltered — Website Layout & Structure

## 1. Product Concept

**Onam Unfiltered** is a single-page, mobile-first Onam-themed web application.

The core experience is:

> **Upload Photo → Choose Roast / Check Vibe → AI Analyzes Image → Get Result → Create Instagram Story → Share**

The MVP does not require:

- User login
- User registration
- User profiles
- Permanent image storage
- Dashboard
- Multiple pages

---

# 2. Overall Page Layout

```text
┌───────────────────────────────────────┐
│              IEDC LOGO               │
│                                       │
│        🌼 ONAM UNFILTERED 🌼          │
│     "How Onam are you, really?"       │
│                                       │
│    ┌─────────────────────────────┐    │
│    │                             │    │
│    │       📸 UPLOAD PHOTO       │    │
│    │                             │    │
│    │   Drag & Drop / Choose      │    │
│    │                             │    │
│    └─────────────────────────────┘    │
│                                       │
│       What do you want to know?       │
│                                       │
│   ┌─────────────┐  ┌─────────────┐   │
│   │ 🔥 ROAST ME │  │ ✨ CHECK VIBE│   │
│   └─────────────┘  └─────────────┘   │
│                                       │
│          Powered by IEDC              │
└───────────────────────────────────────┘
```

---

# 3. Header / Hero Section

The application should not have a separate landing page.

The top of the single page should immediately communicate the purpose of the application.

### Header

```text
[ IEDC ]
```

### Hero

```text
ONAM
UNFILTERED

Your Onam photo.
Our AI.
No mercy. 🌼

Upload your Onam look and find out
what the internet would say.
```

Alternative tagline:

> **You dressed up for Onam. Let's see what AI thinks. 👀**

The photo uploader should appear immediately below the hero.

---

# 4. Photo Uploader

The uploader is the primary interaction.

### Desktop

```text
┌──────────────────────────────────┐
│                                  │
│             📸                   │
│                                  │
│      Drop your Onam photo        │
│                                  │
│              or                  │
│                                  │
│       [ Choose Photo ]           │
│                                  │
│       JPG / PNG • Max 10MB       │
│                                  │
└──────────────────────────────────┘
```

### Mobile

```text
┌─────────────────────────┐
│                         │
│          📸             │
│                         │
│    Upload your photo    │
│                         │
│    [ Choose Photo ]     │
│                         │
└─────────────────────────┘
```

### Supported Input

- JPG
- JPEG
- PNG
- Mobile camera capture
- Mobile gallery
- Desktop drag and drop
- Desktop file picker
- Image size validation
- Maximum file size: 10 MB

---

# 5. Uploaded Photo State

Once the user uploads an image, replace the empty uploader with a preview.

```text
┌──────────────────────────────┐
│                              │
│                              │
│        USER PHOTO            │
│                              │
│                              │
└──────────────────────────────┘

        [ Change Photo ]

     What are we doing today?

┌─────────────────┐  ┌─────────────────┐
│                 │  │                 │
│   🔥 ROAST ME   │  │  ✨ CHECK VIBE  │
│                 │  │                 │
│   No mercy.     │  │  Let's be nice. │
│                 │  │                 │
└─────────────────┘  └─────────────────┘
```

---

# 6. Main Modes

## 6.1 Roast Me

Button:

```text
🔥 ROAST ME
No mercy.
```

Purpose:

Generate a hard, savage, witty, and personalized roast based on the visible content of the uploaded image.

The roast can naturally use:

- Malayalam comedy movies
- Malayalam movie characters
- Movie situations
- Malayalam memes
- Current Instagram trends
- Kerala culture
- College culture
- Onam references

The roast should target visible elements such as:

- Pose
- Expression
- Outfit
- Styling
- Group setting
- Overall vibe
- Visible situation

It must not target sensitive personal characteristics.

---

## 6.2 Check Vibe

Button:

```text
✨ CHECK VIBE
Tell me what this photo feels like.
```

Purpose:

Generate a genuine, natural, emotionally meaningful caption or description based on the photo.

Possible inspiration:

- Malayalam movies
- Movie dialogues
- Songs
- Kerala culture
- Onam memories
- Friendship
- Relationships
- Current trends

The result should avoid generic festival greetings and clichés.

---

# 7. AI API Flow

The browser should never expose the AI provider API key.

The architecture should be:

```text
Browser
   │
   │ image + selected mode
   ▼
Your Next.js API
   │
   ├── /api/roast
   │
   └── /api/vibe
   │
   ▼
AI Vision Model
   │
   ▼
Generated Result
   │
   ▼
Browser
```

---

# 8. Roast API

Frontend request:

```text
POST /api/roast
```

Request contains:

```text
image
+
roast prompt
```

### Prompt Logic

The AI should be instructed to:

- Analyze the uploaded image.
- Understand the visual context.
- Generate a short, savage, witty roast.
- Base the roast on visible aspects of the image.
- Use Malayalam/Kerala references naturally.
- Use movie, meme, trend, college, and Onam references when relevant.
- Avoid random references.
- Avoid generic insults.
- Avoid sensitive characteristics.
- Avoid hateful, threatening, sexual, or discriminatory content.
- Avoid serious accusations.
- Make the output punchy and shareable.
- Generate a different roast when regeneration is requested.

Conceptual prompt:

```text
SYSTEM:
You are an expert Malayalam/Kerala meme culture comedian.

USER:
Analyze this image.

Generate a short, savage and witty roast based ONLY
on visible aspects of the image.

Use Malayalam movie references, characters,
memes, Kerala college culture and Onam references
when they naturally fit.

Do not randomly insert references.

Do not target sensitive characteristics.

Keep it punchy and shareable.
```

---

# 9. Check Vibe API

Frontend request:

```text
POST /api/vibe
```

Request contains:

```text
image
+
vibe prompt
```

### Prompt Logic

The AI should be instructed to:

- Analyze the uploaded Onam photo.
- Understand its visual context.
- Generate a genuine and natural caption.
- Make it feel personal rather than AI-generated.
- Use Malayalam/Kerala references when appropriate.
- Use movie, song, Onam, friendship, relationship, and trend references naturally.
- Avoid generic festival greetings.
- Avoid clichés.
- Make the result suitable for sharing or gifting.

Conceptual prompt:

```text
Analyze this Onam photo.

Describe the vibe of the photo in a fun,
warm and natural way.

Use Malayalam/Kerala cultural references,
movies, songs or Onam memories when relevant.

Avoid generic festival captions.

Make the result feel like something
a real friend would write.
```

---

# 10. Loading State

Avoid a generic "Loading..." message.

Make the loading state part of the experience.

### Roast

```text
👀

AI is judging...

Examining the mundu...
Checking the pose...
Consulting the Malayalam
cinema database...

🌼
```

Possible rotating messages:

- Preparing violence... 🔥
- Checking the pose...
- Consulting the tharavadu...
- Searching the Malayalam cinema archives...
- Finding your weakest angle...
- This might hurt...
- Loading your character assassination...

### Check Vibe

Possible messages:

- Reading the vibes... ✨
- Feeling the Onam energy...
- Looking for the right words...
- Consulting the playlist...
- Finding the perfect caption...

---

# 11. Result Screen

The generated content should become the visual focus.

## Roast Result

```text
┌──────────────────────────────┐
│                              │
│          YOUR PHOTO          │
│                              │
└──────────────────────────────┘

🔥 YOUR ROAST

"Bro dressed like he's about to
inherit the entire tharavadu,
but the pose says he's still
waiting for someone to approve
the family WhatsApp DP."

──────────────────────────────

[ 🔄 Roast Again ]

[ 📋 Copy ]

[ 📸 Create Story ]
```

## Vibe Result

```text
┌──────────────────────────────┐
│                              │
│          YOUR PHOTO          │
│                              │
└──────────────────────────────┘

✨ YOUR VIBE

"Some Onam moments are less about
the celebrations and more about
the people who make them feel like home."

──────────────────────────────

[ 🔄 Check Again ]

[ 📋 Copy ]

[ 📸 Create Story ]
```

---

# 12. Result Actions

Every generated result should have:

### Regenerate

Calls the same API again using the same image.

The regeneration prompt should explicitly request a different response.

```text
Generate a completely different result.
Do not repeat the previous joke, wording,
structure, or reference.
```

### Copy

Copies the generated text to the clipboard.

### Create Story

Opens the Story generation interface.

---

# 13. Instagram Story Generation

The generated result and uploaded photo should be converted into a 9:16 Story.

Standard output:

```text
1080 × 1920
```

Example:

```text
┌─────────────────────┐
│                     │
│       ONAM          │
│     UNFILTERED      │
│                     │
│                     │
│       PHOTO         │
│                     │
│                     │
│  "Bro dressed like  │
│   he's about to..." │
│                     │
│                     │
│      🌼 🌼 🌼       │
│                     │
│        IEDC         │
└─────────────────────┘
```

---

# 14. Story Preview

After clicking `Create Story`:

```text
              STORY PREVIEW

          ┌───────────────┐
          │               │
          │     ONAM      │
          │   UNFILTERED  │
          │               │
          │     PHOTO     │
          │               │
          │     ROAST     │
          │               │
          │      🌼       │
          │               │
          │      IEDC      │
          └───────────────┘

       [ 🔄 Change Style ]

       [ ⬇ Download Story ]

       [ 📤 Share ]
```

---

# 15. Story Design

The generated Story should contain:

- Uploaded photo
- Generated roast/caption
- Onam branding
- Pookalam elements
- Kasavu patterns
- Kerala-inspired decorative elements
- IEDC branding
- `ONAM UNFILTERED` branding

The generated text should remain the main visual element.

---

# 16. Story Templates

For the MVP, do not create a full Canva-like editor.

Instead, provide 2–3 fixed templates.

Example:

```text
Template 1
Traditional Kerala
- Kasavu border
- Pookalam
- Minimal typography

Template 2
Meme
- Large bold roast
- Full-screen image
- Playful elements

Template 3
Modern
- Clean layout
- Large photo
- Minimal Onam decorations
```

---

# 17. Instagram Sharing

The primary action should be:

```text
[ 📤 Share to Instagram ]
```

However, direct Instagram Story publishing from a website should not be treated as universally available.

The application should always have a fallback:

```text
Your Story is ready!

1. Download it to your device.
2. Open Instagram.
3. Add it to your Story.

[ ⬇ Download Story ]

[ Open Instagram ]
```

The core guaranteed flow is:

```text
Generate
   ↓
Download
   ↓
Open Instagram
   ↓
Upload Story
```

---

# 18. Complete User Flow

```text
                 ONAM UNFILTERED
                       │
                       ▼
              ┌─────────────────┐
              │   UPLOAD PHOTO  │
              └────────┬────────┘
                       │
                       ▼
                PHOTO PREVIEW
                       │
                       ▼
          ┌────────────┴────────────┐
          │                         │
          ▼                         ▼
    ┌───────────┐             ┌───────────┐
    │ 🔥 ROAST  │             │ ✨ VIBE   │
    └─────┬─────┘             └─────┬─────┘
          │                         │
          └──────────┬──────────────┘
                     ▼
                AI API CALL
                     │
                     ▼
                  RESULT
                     │
          ┌──────────┼──────────┐
          │          │          │
          ▼          ▼          ▼
       Regenerate   Copy    Create Story
                                │
                                ▼
                         STORY GENERATOR
                                │
                                ▼
                         9:16 PREVIEW
                                │
                         ┌──────┴──────┐
                         ▼             ▼
                      Download      Share
                                      │
                                      ▼
                                  Instagram
```

---

# 19. Frontend Project Structure

Recommended stack:

- Next.js
- React
- TypeScript
- Tailwind CSS
- HTML Canvas or a suitable image-compositing library for Stories

Project structure:

```text
onam-unfiltered/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   │
│   └── api/
│       ├── roast/
│       │   └── route.ts
│       │
│       ├── vibe/
│       │   └── route.ts
│       │
│       └── story/
│           └── route.ts
│
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── PhotoUploader.tsx
│   ├── PhotoPreview.tsx
│   ├── ModeSelector.tsx
│   ├── GenerateButton.tsx
│   ├── LoadingState.tsx
│   ├── ResultCard.tsx
│   ├── ActionButtons.tsx
│   ├── StoryPreview.tsx
│   ├── StoryTemplates.tsx
│   └── Footer.tsx
│
├── lib/
│   ├── ai.ts
│   ├── prompts.ts
│   ├── image.ts
│   └── story.ts
│
├── public/
│   ├── logo/
│   ├── onam/
│   │   ├── pookalam.svg
│   │   ├── kasavu.svg
│   │   └── decorations.svg
│   │
│   └── templates/
│
├── styles/
│   └── globals.css
│
└── package.json
```

---

# 20. Application State

No database is required for the basic MVP.

The frontend can maintain:

```text
photo
    ↓
selectedMode
    ↓
loading
    ↓
generatedResult
    ↓
storyPreview
```

Example:

```typescript
type Mode = "roast" | "vibe";

interface AppState {
  image: File | null;
  previewUrl: string | null;
  mode: Mode | null;
  result: string | null;
  loading: boolean;
  storyGenerated: boolean;
}
```

---

# 21. Backend Architecture

```text
                Browser
                   │
                   │ image + mode
                   ▼
             Next.js API
                   │
          ┌────────┴────────┐
          │                 │
       /api/roast        /api/vibe
          │                 │
          └────────┬────────┘
                   │
                   ▼
              Vision AI
                   │
                   ▼
             Generated text
                   │
                   ▼
                Browser
```

The AI provider API key must remain server-side.

Never use:

```text
Browser → AI Provider
```

Use:

```text
Browser → Your API → AI Provider
```

This allows:

- Rate limiting
- Prompt management
- Output validation
- Model switching
- Abuse prevention
- Usage tracking

---

# 22. Story Generation Architecture

A second AI generation call is not necessarily required for the Story.

The Story can be composed from:

```text
Original Image
+
Generated Roast / Caption
+
Onam Template
+
IEDC Branding
```

Example:

```text
1080 × 1920

┌────────────────────────┐
│       ONAM             │
│     UNFILTERED         │
│                        │
│  ┌──────────────────┐  │
│  │                  │  │
│  │      PHOTO       │  │
│  │                  │  │
│  └──────────────────┘  │
│                        │
│  ┌──────────────────┐  │
│  │      ROAST       │  │
│  │                  │  │
│  └──────────────────┘  │
│                        │
│        🌼 🌼 🌼        │
│                        │
│          IEDC          │
└────────────────────────┘
```

This can be implemented using HTML Canvas or server-side image composition.

---

# 23. UI/UX Principles

The application should follow these principles:

### Mobile First

Instagram sharing is a primary use case, so the mobile experience should be the priority.

### Minimal Steps

The ideal flow is:

```text
Upload → Choose Mode → Generate → Share
```

### Visual Focus

The user's photo and generated content should dominate the interface.

### Playful

Use:

- Malayalam/Kerala visual identity
- Onam colors
- Pookalam
- Kasavu
- Traditional motifs
- Playful animations
- Humorous loading messages

### Fast

Avoid unnecessary screens and forms.

### No Login

The user should be able to start immediately.

---

# 24. Final MVP Screen Structure

```text
                         IEDC
                          │
                 🌼 ONAM UNFILTERED 🌼
                 Your photo. Your vibe.

             ┌─────────────────────────┐
             │                         │
             │      UPLOAD PHOTO       │
             │                         │
             │          📸             │
             │                         │
             │    [ Choose Photo ]     │
             │                         │
             └─────────────────────────┘


                  WHAT'S THE VIBE?

          ┌─────────────┐  ┌─────────────┐
          │             │  │             │
          │ 🔥 ROAST ME │  │ ✨ CHECK VIBE│
          │             │  │             │
          └─────────────┘  └─────────────┘


                     ↓ AI ↓


               🔥 YOUR ROAST

       "Your roast appears here..."

             [ 🔄 Again ]

             [ 📋 Copy ]

          [ 📸 Create Story ]


                     ↓


                STORY PREVIEW

             ┌──────────────┐
             │              │
             │    PHOTO     │
             │              │
             │    ROAST     │
             │              │
             │     🌼       │
             │     IEDC     │
             └──────────────┘

       [ ⬇ Download ]  [ 📤 Share ]

                    IEDC
              ONAM UNFILTERED
```

---

# 25. MVP Scope

## Must Have

- [ ] Single-page Onam-themed UI
- [ ] Photo upload
- [ ] Mobile camera/gallery support
- [ ] Desktop file upload
- [ ] Photo preview
- [ ] Roast Me mode
- [ ] Check Vibe mode
- [ ] Vision AI image understanding
- [ ] Separate Roast and Vibe prompts
- [ ] Malayalam/Kerala/movie/meme/trend-aware generation
- [ ] Loading states
- [ ] Regenerate
- [ ] Copy result
- [ ] 9:16 Story generation
- [ ] Onam Story template
- [ ] IEDC branding
- [ ] Story preview
- [ ] Story download
- [ ] Instagram sharing/fallback
- [ ] Responsive mobile-first design
- [ ] Basic rate limiting
- [ ] Image validation
- [ ] No permanent image storage

## Future Enhancements

- [ ] Multiple Story templates
- [ ] Roast intensity levels
- [ ] Multiple caption personalities
- [ ] More sophisticated trend/reference library
- [ ] Analytics dashboard
- [ ] Additional Onam games/features
- [ ] Advanced Story customization
