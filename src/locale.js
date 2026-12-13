import { ref } from 'vue'

const storageKey = 'vincent-portfolio-language'
const lang = ref('zh')

try {
    if (localStorage.getItem(storageKey) === 'en') lang.value = 'en'
} catch {
    // 無法使用瀏覽器儲存時，仍可在本次瀏覽切換語言。
}

export { lang }

export function setLanguage(language) {
    lang.value = language
    try {
        localStorage.setItem(storageKey, language)
    } catch {
        // 語言狀態已更新，可繼續使用網站。
    }
}

export function t(zh, en) {
    return lang.value === 'en' ? en : zh
}

export function localize(item) {
    return lang.value === 'en' && item.en ? { ...item, ...item.en } : item
}
