export type Script = 'hiragana' | 'katakana'
export type RowId = 'vowel' | 'k' | 's' | 't' | 'n' | 'h' | 'm' | 'y' | 'r' | 'w' | 'nn'

export interface Kana {
  romaji: string
  hiragana: string
  katakana: string
  row: RowId
}

export interface KanaRow {
  id: RowId
  label: string
}

export const ROWS: KanaRow[] = [
  { id: 'vowel', label: 'Vowels' },
  { id: 'k',     label: 'K' },
  { id: 's',     label: 'S' },
  { id: 't',     label: 'T' },
  { id: 'n',     label: 'N' },
  { id: 'h',     label: 'H' },
  { id: 'm',     label: 'M' },
  { id: 'y',     label: 'Y' },
  { id: 'r',     label: 'R' },
  { id: 'w',     label: 'W' },
  { id: 'nn',    label: 'N (n)' },
]

export const KANA: Kana[] = [
  { romaji: 'a',   hiragana: 'あ', katakana: 'ア', row: 'vowel' },
  { romaji: 'i',   hiragana: 'い', katakana: 'イ', row: 'vowel' },
  { romaji: 'u',   hiragana: 'う', katakana: 'ウ', row: 'vowel' },
  { romaji: 'e',   hiragana: 'え', katakana: 'エ', row: 'vowel' },
  { romaji: 'o',   hiragana: 'お', katakana: 'オ', row: 'vowel' },
  { romaji: 'ka',  hiragana: 'か', katakana: 'カ', row: 'k' },
  { romaji: 'ki',  hiragana: 'き', katakana: 'キ', row: 'k' },
  { romaji: 'ku',  hiragana: 'く', katakana: 'ク', row: 'k' },
  { romaji: 'ke',  hiragana: 'け', katakana: 'ケ', row: 'k' },
  { romaji: 'ko',  hiragana: 'こ', katakana: 'コ', row: 'k' },
  { romaji: 'sa',  hiragana: 'さ', katakana: 'サ', row: 's' },
  { romaji: 'shi', hiragana: 'し', katakana: 'シ', row: 's' },
  { romaji: 'su',  hiragana: 'す', katakana: 'ス', row: 's' },
  { romaji: 'se',  hiragana: 'せ', katakana: 'セ', row: 's' },
  { romaji: 'so',  hiragana: 'そ', katakana: 'ソ', row: 's' },
  { romaji: 'ta',  hiragana: 'た', katakana: 'タ', row: 't' },
  { romaji: 'chi', hiragana: 'ち', katakana: 'チ', row: 't' },
  { romaji: 'tsu', hiragana: 'つ', katakana: 'ツ', row: 't' },
  { romaji: 'te',  hiragana: 'て', katakana: 'テ', row: 't' },
  { romaji: 'to',  hiragana: 'と', katakana: 'ト', row: 't' },
  { romaji: 'na',  hiragana: 'な', katakana: 'ナ', row: 'n' },
  { romaji: 'ni',  hiragana: 'に', katakana: 'ニ', row: 'n' },
  { romaji: 'nu',  hiragana: 'ぬ', katakana: 'ヌ', row: 'n' },
  { romaji: 'ne',  hiragana: 'ね', katakana: 'ネ', row: 'n' },
  { romaji: 'no',  hiragana: 'の', katakana: 'ノ', row: 'n' },
  { romaji: 'ha',  hiragana: 'は', katakana: 'ハ', row: 'h' },
  { romaji: 'hi',  hiragana: 'ひ', katakana: 'ヒ', row: 'h' },
  { romaji: 'fu',  hiragana: 'ふ', katakana: 'フ', row: 'h' },
  { romaji: 'he',  hiragana: 'へ', katakana: 'ヘ', row: 'h' },
  { romaji: 'ho',  hiragana: 'ほ', katakana: 'ホ', row: 'h' },
  { romaji: 'ma',  hiragana: 'ま', katakana: 'マ', row: 'm' },
  { romaji: 'mi',  hiragana: 'み', katakana: 'ミ', row: 'm' },
  { romaji: 'mu',  hiragana: 'む', katakana: 'ム', row: 'm' },
  { romaji: 'me',  hiragana: 'め', katakana: 'メ', row: 'm' },
  { romaji: 'mo',  hiragana: 'も', katakana: 'モ', row: 'm' },
  { romaji: 'ya',  hiragana: 'や', katakana: 'ヤ', row: 'y' },
  { romaji: 'yu',  hiragana: 'ゆ', katakana: 'ユ', row: 'y' },
  { romaji: 'yo',  hiragana: 'よ', katakana: 'ヨ', row: 'y' },
  { romaji: 'ra',  hiragana: 'ら', katakana: 'ラ', row: 'r' },
  { romaji: 'ri',  hiragana: 'り', katakana: 'リ', row: 'r' },
  { romaji: 'ru',  hiragana: 'る', katakana: 'ル', row: 'r' },
  { romaji: 're',  hiragana: 'れ', katakana: 'レ', row: 'r' },
  { romaji: 'ro',  hiragana: 'ろ', katakana: 'ロ', row: 'r' },
  { romaji: 'wa',  hiragana: 'わ', katakana: 'ワ', row: 'w' },
  { romaji: 'wo',  hiragana: 'を', katakana: 'ヲ', row: 'w' },
  { romaji: 'n',   hiragana: 'ん', katakana: 'ン', row: 'nn' },
]
