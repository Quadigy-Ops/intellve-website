/** Most digits a number may have after its country code. */
export const PHONE_DIGITS = 10
export const homeCode = '+91'

// India first, as most visitors are there. Countries that share a code share a line, so every code appears once.
const list = `India +91
Afghanistan +93|Albania +355|Algeria +213|Andorra +376|Angola +244|Argentina +54|Armenia +374|Aruba +297|Australia +61|Austria +43|Azerbaijan +994
Bahrain +973|Bangladesh +880|Belarus +375|Belgium +32|Belize +501|Benin +229|Bhutan +975|Bolivia +591|Bosnia and Herzegovina +387|Botswana +267|Brazil +55|Brunei +673|Bulgaria +359|Burkina Faso +226|Burundi +257
Cambodia +855|Cameroon +237|Cape Verde +238|Central African Republic +236|Chad +235|Chile +56|China +86|Colombia +57|Comoros +269|Congo +242|Congo (DRC) +243|Costa Rica +506|Croatia +385|Cuba +53|Cyprus +357|Czechia +420
Denmark +45|Djibouti +253|Ecuador +593|Egypt +20|El Salvador +503|Equatorial Guinea +240|Eritrea +291|Estonia +372|Eswatini +268|Ethiopia +251
Fiji +679|Finland +358|France +33|French Polynesia +689|Gabon +241|Gambia +220|Georgia +995|Germany +49|Ghana +233|Gibraltar +350|Greece +30|Greenland +299|Guatemala +502|Guinea +224|Guinea-Bissau +245|Guyana +592
Haiti +509|Honduras +504|Hong Kong +852|Hungary +36|Iceland +354|Indonesia +62|Iran +98|Iraq +964|Ireland +353|Israel +972|Italy +39|Ivory Coast +225
Japan +81|Jordan +962|Kenya +254|Kiribati +686|Kosovo +383|Kuwait +965|Kyrgyzstan +996|Laos +856|Latvia +371|Lebanon +961|Lesotho +266|Liberia +231|Libya +218|Liechtenstein +423|Lithuania +370|Luxembourg +352
Macau +853|Madagascar +261|Malawi +265|Malaysia +60|Maldives +960|Mali +223|Malta +356|Marshall Islands +692|Mauritania +222|Mauritius +230|Mexico +52|Micronesia +691|Moldova +373|Monaco +377|Mongolia +976|Montenegro +382|Morocco +212|Mozambique +258|Myanmar +95
Namibia +264|Nauru +674|Nepal +977|Netherlands +31|New Caledonia +687|New Zealand +64|Nicaragua +505|Niger +227|Nigeria +234|North Korea +850|North Macedonia +389|Norway +47
Oman +968|Pakistan +92|Palau +680|Palestine +970|Panama +507|Papua New Guinea +675|Paraguay +595|Peru +51|Philippines +63|Poland +48|Portugal +351|Qatar +974|Romania +40|Russia and Kazakhstan +7|Rwanda +250
Samoa +685|San Marino +378|São Tomé and Príncipe +239|Saudi Arabia +966|Senegal +221|Serbia +381|Seychelles +248|Sierra Leone +232|Singapore +65|Slovakia +421|Slovenia +386|Solomon Islands +677|Somalia +252|South Africa +27|South Korea +82|South Sudan +211|Spain +34|Sri Lanka +94|Sudan +249|Suriname +597|Sweden +46|Switzerland +41|Syria +963
Taiwan +886|Tajikistan +992|Tanzania +255|Thailand +66|Timor-Leste +670|Togo +228|Tonga +676|Tunisia +216|Turkey +90|Turkmenistan +993|Tuvalu +688
Uganda +256|Ukraine +380|United Arab Emirates +971|United Kingdom +44|United States, Canada and Caribbean +1|Uruguay +598|Uzbekistan +998|Vanuatu +678|Venezuela +58|Vietnam +84|Yemen +967|Zambia +260|Zimbabwe +263`

export const dialCodes = list.split(/[|\n]/).map((line) => {
  const at = line.lastIndexOf(' ')
  return { country: line.slice(0, at), code: line.slice(at + 1) }
})

/** What was typed or pasted, as digits only. A pasted number may bring its own country code. */
export function tidyPhone(raw: string, code: string, before: string) {
  let digits = raw.replace(/\D/g, '')
  if (raw.trim().startsWith('+')) {
    const own = dialCodes.find((dial) => digits.startsWith(dial.code.slice(1)))
    if (own) {
      code = own.code
      digits = digits.slice(code.length - 1)
    }
  } else if (digits.length === PHONE_DIGITS + code.length - 1 && digits.length > before.length + 1 && digits.startsWith(code.slice(1))) {
    digits = digits.slice(code.length - 1)
  }
  // Indian numbers are often written with a 0 in front, which isn't part of the number.
  if (code === homeCode) digits = digits.replace(/^0+/, '')
  return { code, digits: digits.slice(0, PHONE_DIGITS) }
}

/** The phone answer as it is saved, "+91 9876543210", or what is wrong with it. Leaving it empty is fine. */
export function readPhone(form: FormData): { phone: string; error?: string } {
  const digits = String(form.get('phone') ?? '').trim()
  if (!digits) return { phone: '' }
  const code = String(form.get('phoneCode') ?? '')
  if (!dialCodes.some((dial) => dial.code === code)) return { phone: '', error: 'Choose a country code.' }
  if (code === homeCode ? !/^\d{10}$/.test(digits) : !/^\d{5,10}$/.test(digits)) {
    return { phone: '', error: code === homeCode ? 'Enter all 10 digits.' : 'Enter 5 to 10 digits.' }
  }
  return { phone: `${code} ${digits}` }
}
