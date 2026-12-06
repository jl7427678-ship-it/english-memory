# Third-party practice content

## User-provided Listening 1518 vocabulary

- Source: user-uploaded `听力常规词汇_1518.csv`. The original upstream source and the meaning of its occurrence fields have not been independently verified.
- Imported as a separate deck, `ielts_listening_1518`, with 1518 words/phrases and the supplied Chinese meanings. Original row IDs, category, group, parts and passage_count are retained in `sourceRow`.
- No word forms were merged and no definitions, example sentences or official examination-frequency claims were generated. This does not replace the existing Listening 300 deck or its progress.

## Sentence dictation practice

- Reused bilingual examples: [kknono668/toeic-vocab-tw](https://huggingface.co/datasets/kknono668/toeic-vocab-tw), CC BY-SA 4.0; examples are already included in the existing TOEIC vocabulary data. The sentence-completion adapter blanks exact target-word occurrences and preserves the original English sentence and Chinese translation.
- Supplementary sentences and translations in `data/dictation-supplement.tsv` are independently authored practice material, made available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- `data/vocab-dictation-examples.json` retains the source of each example. The pack is supplementary study material, not official IELTS/TOEIC examination questions or original examination recordings. Audio is synthesized by Kokoro, either at build time (the Listening 300 audio pack) or locally on the learner's device.
- Rebuild the example index with `node scripts/build-dictation-examples.mjs`.

The built-in exam practice packs are simulations. They are not official TOEIC or IELTS examination papers and are not endorsed by the owners of those examinations.

## High-quality local speech

- Runtime library: [kokoro-js](https://github.com/hexgrad/kokoro), pinned to version 1.2.1.
- Model: [Kokoro-82M v1.0 ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX).
- License: Apache License 2.0.
- Use here: English words, full sentences, and imported study text can be synthesized locally in the browser. The quantized model is downloaded on demand and is not bundled with or precached by this site.

## Lightweight local neural speech

- Runtime library: [Mintplex Labs Piper TTS Web](https://github.com/Mintplex-Labs/piper-tts-web), pinned to version 1.0.3.
- Voice model: `en_US-hfc_female-medium` from [Piper voices](https://huggingface.co/rhasspy/piper-voices).
- License: MIT.
- Use here: Piper is the default English speech engine for lower-memory devices. Runtime assets and the selected voice are downloaded only on first use, inference stays on the device, and the model is not bundled with or precached by this site.

## IELTS computer-test interaction reference

- Source: [aknahin/ielts-on-computer](https://github.com/aknahin/ielts-on-computer)
- License: MIT
- Use here: the Full Mock shell independently adapts the upstream interaction model for its split reading pane, stable word-range highlights, anchored notes, question navigator, display preferences, one-pass listening controls, wall-clock timer, and submission flow. No official IELTS branding or upstream question paper is included.

MIT License

Copyright (c) 2026 Asrafuzzaman Khan Nahin

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## TOEIC Part 5 starter pack

- Source: [kdeppaei/toeic-question-ocean](https://github.com/kdeppaei/toeic-question-ocean)
- Source file: `question-bank.js`
- License: MIT
- Use here: a small adapted subset of the repository's original simulation questions, with Simplified Chinese explanations.

## IELTS synthetic reading starter pack

- Source: [LuchoBazz/ielts-ai-dataset](https://github.com/LuchoBazz/ielts-ai-dataset)
- Source file: `datasets/synthetic-official-mocks/reading/ielts-reading-academic-001.json`
- License: Creative Commons Attribution 4.0 International (CC BY 4.0)
- Use here: an adapted and shortened reading passage with a subset of practice question patterns. The upstream dataset describes this material as AI-generated synthetic practice.

## Architecture research only

[aimerfeng/ists](https://github.com/aimerfeng/ists) (MIT) was reviewed for its local-first IELTS practice structure and its explicit policy of excluding copyrighted commercial books, official past papers, scraped question banks, and unlicensed audio. No ISTS code or question content is copied into this repository.

## IELTS Atlas Reading adapter

- Source: [sallowayma-git/IELTS-practice](https://github.com/sallowayma-git/IELTS-practice), known as IELTS Atlas.
- Pinned source revision: `1e2e47ed18f1a9005af8ae0e5592f80ee8d412b3`.
- Source code license: GNU GPL v3.0.
- Integration: this repository contains an independently written adapter and a metadata-only catalog. Reading passages, questions, answers, and explanations are not copied into this repository; each selected exam shard is fetched on demand from the pinned upstream revision.
- Content notice: the upstream project states that question sources, passages, PDFs, images, and explanation material may be subject to third-party rights. Those rights are not granted by its code license. Use is limited here to personal study; the material is not represented as official IELTS content.

## Italiano vocabulary

- Meanings and grammatical metadata: [Chinese Wiktionary](https://zh.wiktionary.org/) extracted by [Kaikki / Wiktextract](https://kaikki.org/zhwiktionary/). License: Creative Commons Attribution-ShareAlike 4.0 and GNU Free Documentation License.
- Frequency ranking: [hermitdave/FrequencyWords](https://github.com/hermitdave/FrequencyWords), Italian OpenSubtitles2018 frequency list. Content license: CC BY-SA 4.0; generator code license: MIT.
- Integration: build-time normalization converts Traditional Chinese to Simplified Chinese, removes unusable entries, keeps source-provided part of speech, gender, plural, infinitive, IPA, example and frequency fields where present, and writes one Core deck plus static Full-deck shards. No AI-generated translations or grammatical fields are added.
# Italiano beginner course

- Source: [Open-Apps-Studio/lingo-lessons](https://github.com/Open-Apps-Studio/lingo-lessons), `src/content/packs/it-en.json`
- Pinned revision: `aa65f4eafcf8c6c777249767a9ec681a68c2bed3`
- License: MIT
- Use: the Italian course pack is adapted into the local Section / Unit / Lesson format in `data/italian-course.json`; the upstream application itself is not copied.

## Pre-generated vocabulary dictation audio

- Files: `assets/dictation/ielts-listening-300/heart-v1/`, indexed by `data/ielts-listening-300-audio.json`.
- Generated locally using [hexgrad/Kokoro](https://github.com/hexgrad/kokoro), kokoro-js 1.2.1 and [onnx-community/Kokoro-82M-v1.0-ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX), Apache-2.0 model and inference package; voice `af_heart`, speed 0.9. These are synthesized learning examples, not human recordings or Cambridge/IELTS examination audio.
- Sentence sources are recorded per entry in `data/vocab-dictation-examples.json` and the audio manifest. TOEIC example sentences are adapted from [kknono668/toeic-vocab-tw](https://huggingface.co/datasets/kknono668/toeic-vocab-tw), CC BY-SA 4.0; supplementary sentences were independently written for this application.
- The generated audio collection is distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) with attribution to the sentence authors and this application. No original Cambridge PDFs, exam questions or official recordings are included.
- MP3 encoding uses lamejs 1.2.1 (LGPL-3.0), at build time only; neither the encoder nor the model weights are bundled into the web application.
