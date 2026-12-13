<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { t } from '../locale'
import { figmaUrl, projects } from '../portfolio'

const sectionAssets = import.meta.env.BASE_URL + 'assets/sections/'
const contactAddress = import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'babycome02@gmail.com'
const links = [
    { id: 'github', title: 'GitHub', subtitle: '程式碼倉庫', enSubtitle: 'Code repositories', icon: 'github-contact', url: 'https://github.com/vincent0922-wen' },
    { id: 'figma', title: 'Figma', subtitle: '設計原型', enSubtitle: 'Design prototype', icon: 'figma-contact', url: projects.find(project => project.id === 'figma-portfolio')?.demoUrl || figmaUrl },
    { id: 'linkedin', title: 'LinkedIn', subtitle: '專業履歷', enSubtitle: 'Professional profile', icon: 'linkedin', url: import.meta.env.VITE_CONTACT_LINKEDIN_URL },
    { id: 'resume', title: '完整履歷下載', enTitle: 'Download Résumé', subtitle: 'PDF 檔案下載', enSubtitle: 'PDF download', icon: 'resume', url: import.meta.env.VITE_CONTACT_RESUME_URL },
]

const name = ref('')
const email = ref('')
const message = ref('')
const copyState = ref('')
const draftUrl = ref('')
let copyResetTimer
let copyRequest = 0

const copyFeedback = computed(() => {
    if (copyState.value === 'copied') return t('✓ 已複製信箱地址！', '✓ Email Copied!')
    if (copyState.value === 'failed') return t('無法自動複製，請選取信箱地址手動複製。', 'Could not copy. Select the email address to copy it manually.')
    return t('點擊複製信箱地址', 'Click to copy the email address')
})

async function copyEmail() {
    const request = ++copyRequest
    let result = 'copied'
    try {
        await navigator.clipboard.writeText(contactAddress)
    } catch {
        result = 'failed'
    }
    if (request !== copyRequest) return // 快速連點時只保留最後一次的回饋。

    copyState.value = result
    clearTimeout(copyResetTimer)
    copyResetTimer = setTimeout(() => { copyState.value = '' }, 2500)
}

onBeforeUnmount(() => {
    copyRequest += 1
    clearTimeout(copyResetTimer)
})

function openMailDraft() {
    const subject = t('作品集聯絡｜', 'Portfolio inquiry | ') + name.value
    const body = [
        t('稱呼：', 'Name: ') + name.value,
        t('聯絡信箱：', 'Email: ') + email.value,
        '',
        message.value,
    ].join('\r\n')

    // 編碼欄位與換行，保留中英文及特殊符號；郵件由訪客在郵件程式確認寄出。
    draftUrl.value = 'mailto:' + contactAddress + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
    window.location.href = draftUrl.value
}
</script>

<template>
    <div class="section-page contact-section">
        <div class="shell inner-page">
            <section class="connect-card" aria-labelledby="contact-title">
                <div class="connect-info">
                    <header class="page-heading section-page-heading contact-heading">
                        <p class="eyebrow section-badge" lang="en">Let’s Connect</p>
                        <h1 id="contact-title">{{ t('聯絡我', 'Contact') }}</h1>
                        <p>{{ t('歡迎與我聯繫，交流合作或探討前端技術！', 'Get in touch to discuss collaboration or front-end development!') }}</p>
                    </header>

                    <button
                        type="button" class="contact-email" :class="{ 'email-copied': copyState === 'copied' }"
                        :aria-label="t('複製信箱地址：', 'Copy email address: ') + contactAddress"
                        @click="copyEmail"
                    >
                        <img :src="sectionAssets + 'mail.svg'" alt="" width="20" height="20">
                        <span class="contact-email-address">{{ contactAddress }}</span>
                        <span class="contact-copy-label" aria-hidden="true">{{ t('點擊複製', 'Copy') }}</span>
                        <span class="contact-copy-feedback" aria-hidden="true">{{ copyFeedback }}</span>
                    </button>

                    <span class="contact-announcement" role="status">{{ copyState ? copyFeedback : '' }}</span>
                    <p class="contact-location">
                        <img :src="sectionAssets + 'location.svg'" alt="" width="20" height="20">
                        {{ t('台灣・台中 / 遠端合作', 'Taichung, Taiwan / Open to Remote') }}
                    </p>

                    <ul class="contact-links" role="list" :aria-label="t('社群與履歷', 'Social links and résumé')">
                        <li v-for="link in links" :key="link.id">
                            <component
                                :is="link.url ? 'a' : 'span'" class="contact-link"
                                :class="{ 'contact-link-resume': link.id === 'resume' }"
                                :href="link.url" :download="link.url && link.id === 'resume' ? '' : undefined"
                                :target="link.url && link.id !== 'resume' ? '_blank' : undefined"
                                :rel="link.url && link.id !== 'resume' ? 'noopener noreferrer' : undefined"
                            >
                                <img :src="sectionAssets + link.icon + '.svg'" alt="" width="32" height="32">
                                <strong>{{ t(link.title, link.enTitle ?? link.title) }}</strong>
                                <small>
                                    {{ t(link.subtitle, link.enSubtitle) }}
                                    <span v-if="link.url" aria-hidden="true">↗</span>
                                    <span v-else> · {{ t('待提供', 'Coming soon') }}</span>
                                </small>
                            </component>
                        </li>
                    </ul>
                </div>

                <form class="contact-form" aria-labelledby="contact-form-title" @submit.prevent="openMailDraft">
                    <h2 id="contact-form-title">{{ t('寄信給我', 'Send a Message') }}</h2>
                    <div class="contact-field">
                        <label for="contact-name">{{ t('您的稱呼', 'Name') }}</label>
                        <input id="contact-name" v-model.trim="name" :placeholder="t('例如：林小姐 / Alex', 'e.g. Alex Lee')" autocomplete="name" pattern=".*\S.*" required>
                    </div>
                    <div class="contact-field">
                        <label for="contact-email">{{ t('聯絡信箱', 'Email') }}</label>
                        <input id="contact-email" v-model.trim="email" type="email" :placeholder="t('例如：name@company.com', 'e.g. name@company.com')" autocomplete="email" required>
                    </div>
                    <div class="contact-field contact-message-field">
                        <label for="contact-message">{{ t('訊息內容', 'Message') }}</label>
                        <textarea
                            id="contact-message" v-model.trim="message"
                            :placeholder="t('歡迎分享合作想法或面試邀約…', 'Tell me about a collaboration or interview…')"
                            rows="6" required
                        ></textarea>
                    </div>
                    <button class="button contact-submit" type="submit">{{ t('發送訊息', 'Send Message') }}</button>
                    <div class="contact-form-feedback" aria-live="polite">
                        <template v-if="draftUrl">
                            <p>{{ t('草稿已準備好，請確認內容後在郵件程式寄出。', 'Your draft is ready. Review it and send it from your email app.') }}</p>
                            <a :href="draftUrl">{{ t('重新開啟郵件草稿', 'Reopen email draft') }}</a>
                        </template>
                        <p v-else>{{ t('送出會開啟你的郵件程式，讓你確認內容後寄出。', 'This opens your email app so you can review the message before sending.') }}</p>
                    </div>
                </form>
            </section>
        </div>
    </div>
</template>


<style scoped>
.contact-section {
    background: radial-gradient(ellipse at 20% 5%, var(--surface), transparent 68%), var(--surface-soft);
}

.connect-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: stretch;
    gap: 36px; /* 兩欄共用同一行高度，外框頂端與底端可對齊。 */
    padding: clamp(18px, 2.9vw, 46px);
    border: 1px solid var(--line);
    border-radius: 24px;
    background: var(--surface);
    box-shadow: 0 18px 38px var(--shadow-raised);
}

.connect-info {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
}
.contact-heading { margin-bottom: 6px; }
.contact-heading .section-badge { vertical-align: top; } /* 齊平表單框，避免行內元素的基線留白。 */

.contact-email, .contact-location {
    min-width: 0;
    padding: 10px 13px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--surface-soft);
    color: var(--ink);
    font-size: .875rem;
}
.contact-email {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 5px 9px;
    text-align: left;
    transition: background-color .18s ease, border-color .18s ease;
}
.contact-email:hover { background: var(--surface-tint); border-color: var(--line-strong); }
.contact-email:active { background: var(--line-strong); }
.contact-email-address { font-weight: 750; overflow-wrap: anywhere; user-select: text; }
.contact-copy-label {
    padding: 5px 10px;
    border-radius: 999px;
    background: var(--surface-tint);
    color: var(--accent-pressed);
    font-size: .75rem;
    font-weight: 700;
    white-space: nowrap;
}
.contact-email:hover .contact-copy-label { background: var(--line-strong); }
.contact-copy-feedback { grid-column: 2 / -1; min-height: 1.5em; color: var(--muted); font-size: .75rem; line-height: 1.5; }
.email-copied .contact-copy-feedback { color: #285d3f; font-weight: 700; }
.contact-location { display: flex; align-items: center; gap: 9px; }

.contact-links {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin: auto 0 0; /* 左欄末端固定為社群卡片底緣。 */
    padding: 0;
    list-style: none;
}
.contact-link {
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 5px;
    height: 100%;
    min-height: 112px;
    padding: 12px 6px;
    border: 1px solid var(--line);
    border-radius: 13px;
    background: var(--surface);
    text-align: center;
}
.contact-link strong { font-size: 15px; font-weight: 750; }
.contact-link small { color: var(--muted); font-size: 12px; }
.contact-link-resume { border-color: var(--accent-fill); background: var(--surface-soft); }
a.contact-link { transition: transform .18s ease, background-color .18s ease, box-shadow .18s ease; }
a.contact-link:hover { transform: translateY(-2px); background: var(--surface-tint); box-shadow: 0 6px 14px var(--shadow-raised); }
a.contact-link:active { background: var(--line-strong); }

.contact-form {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
    padding: clamp(15px, 1.7vw, 26px);
    border: 1px solid var(--line);
    border-radius: 15px;
    background: var(--surface-soft);
}
.contact-form h2 { margin-bottom: 2px; font-size: 1rem; }
.contact-field { display: flex; flex-direction: column; gap: 5px; }
.contact-field label { font-size: .875rem; font-weight: 700; }
.contact-field input, .contact-field textarea {
    width: 100%;
    min-width: 0;
    padding: 9px 11px;
    border: 1px solid var(--line-strong);
    border-radius: 8px;
    background: var(--surface);
    color: var(--ink);
    font: inherit;
    font-size: .9rem;
}
.contact-field input { min-height: 42px; }
.contact-field input:focus, .contact-field textarea:focus { border-color: var(--accent); }
.contact-message-field, .contact-message-field textarea { flex: 1 0 auto; } /* 訊息框優先吸收表單的剩餘高度。 */
.contact-message-field textarea { min-height: 170px; resize: vertical; }

.contact-submit {
    justify-content: center;
    min-height: 44px;
    border-radius: 9px;
    background: var(--ink);
    color: #fff;
    transition: background-color .18s ease, transform .18s ease, box-shadow .18s ease;
}
.contact-submit:hover { transform: translateY(-2px); background: var(--accent-pressed); box-shadow: 0 7px 18px var(--shadow-raised); }
.contact-submit:active { transform: none; background: #271a13; }
.contact-form-feedback {
    min-height: 2.7em;
    color: var(--muted);
    font-size: .78rem;
    line-height: 1.55;
}
.contact-form-feedback a { color: var(--accent); font-weight: 700; text-decoration: underline; }

.contact-announcement {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}

@media (width < 768px) {
    .connect-card { grid-template-columns: minmax(0, 1fr); gap: 24px; }
}
@media (prefers-reduced-motion: reduce) {
    .contact-email, a.contact-link, .contact-submit { transition: none; }
    a.contact-link:hover, .contact-submit:hover { transform: none; }
}
</style>
