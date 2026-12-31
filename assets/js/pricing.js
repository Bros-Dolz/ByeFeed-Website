// ByeFeed website: prices in the visitor's own currency.
//
// ByeFeed is sold in three income tiers, so one US price on the page is the
// wrong number for most of the countries it ships to. DATA below is generated
// by tools/build_local_prices.mjs from play-console-prices.csv (Play Console's
// own regional price export), play-pricing-tiers.csv (the tiers behind it) and
// a day's exchange rates. Run that script again to refresh it; never edit DATA
// by hand.
//
// Which figures are exact:
//   * The CURRENCY and all three prices are Play Console's own, for every
//     market, as read on 2026-12-31.
//
// Detection is entirely local, in this order: a country the visitor picked
// before, then the device timezone, then the browser locale's region, then
// the United States. Nothing is sent anywhere; the picker exists because each
// of those signals can be wrong. With JavaScript off, the page shows the US
// prices already written into the HTML.
(function () {
  "use strict";

  // code | name | tier | currency | monthly | yearly | lifetime
  var DATA = "AE|United Arab Emirates|1|AED|26.99|229.99|659.99;AG|Antigua & Barbuda|1|USD|6.99|59.99|169.99;AT|Austria|1|EUR|7.49|64.99|179.99;AU|Australia|1|AUD|10.99|93.99|264.99;AW|Aruba|1|USD|6.99|59.99|169.99;BE|Belgium|1|EUR|7.49|64.99|184.99;BG|Bulgaria|1|EUR|7.49|64.99|179.99;BH|Bahrain|1|USD|7.49|64.99|189.99;BM|Bermuda|1|USD|6.99|59.99|169.99;BS|Bahamas|1|USD|6.99|59.99|169.99;CA|Canada|1|CAD|9.99|84.99|234.99;CH|Switzerland|1|CHF|5.8|50|140;CR|Costa Rica|1|CRC|3200|27100|77000;CY|Cyprus|1|EUR|7.49|64.99|179.99;CZ|Czechia|1|CZK|179.99|1599.99|4399.99;DE|Germany|1|EUR|7.49|64.99|179.99;DK|Denmark|1|DKK|59|495|1399;EE|Estonia|1|EUR|7.49|64.99|184.99;ES|Spain|1|EUR|7.49|64.99|184.99;FI|Finland|1|EUR|7.49|64.99|189.99;FR|France|1|EUR|7.49|64.99|179.99;GB|United Kingdom|1|GBP|6.49|53.99|149.99;GI|Gibraltar|1|GBP|5.49|45.49|124.99;GR|Greece|1|EUR|7.49|64.99|184.99;HK|Hong Kong|1|HKD|55.9|469|1329;HR|Croatia|1|EUR|7.49|64.99|189.99;HU|Hungary|1|HUF|2890|24499|69499;IE|Ireland|1|EUR|7.49|64.99|184.99;IL|Israel|1|ILS|21|175|525;IS|Iceland|1|EUR|7.61|65.31|184.99;IT|Italy|1|EUR|7.49|64.99|184.99;JP|Japan|1|JPY|1200|10400|29500;KN|St. Kitts & Nevis|1|USD|6.99|59.99|169.99;KR|South Korea|1|KRW|10000|89000|250000;KW|Kuwait|1|USD|6.99|59.99|169.99;KY|Cayman Islands|1|USD|6.99|59.99|169.99;LC|St. Lucia|1|USD|6.99|59.99|169.99;LI|Liechtenstein|1|CHF|6.3|55|150;LT|Lithuania|1|EUR|7.49|64.99|184.99;LU|Luxembourg|1|EUR|6.99|59.99|174.99;LV|Latvia|1|EUR|7.49|64.99|184.99;MC|Monaco|1|EUR|7.49|64.99|179.99;MO|Macao|1|MOP|56.88|488|1380;MT|Malta|1|EUR|7.25|62.15|179.99;MV|Maldives|1|USD|6.99|59.99|169.99;NL|Netherlands|1|EUR|7.49|64.99|184.99;NO|Norway|1|NOK|85|709|1999;NZ|New Zealand|1|NZD|13.99|119.99|344.99;OM|Oman|1|USD|7.49|64.99|179.99;PL|Poland|1|PLN|32.99|284.99|809.99;PT|Portugal|1|EUR|7.49|64.99|184.99;QA|Qatar|1|QAR|25|220|620;RO|Romania|1|RON|38.99|334.99|999.99;SA|Saudi Arabia|1|SAR|29.99|259.99|729.99;SC|Seychelles|1|USD|6.99|59.99|169.99;SE|Sweden|1|SEK|85|739|2049;SG|Singapore|1|SGD|9.49|83.98|239.98;SI|Slovenia|1|EUR|7.49|64.99|184.99;SK|Slovakia|1|EUR|7.49|64.99|184.99;SM|San Marino|1|EUR|5.99|54.99|149.99;TC|Turks & Caicos Islands|1|USD|6.99|59.99|169.99;TW|Taiwan|1|TWD|230|2000|5880;US|United States|1|USD|6.99|59.99|169.99;VA|Vatican City|1|EUR|5.99|54.99|149.99;VG|British Virgin Islands|1|USD|6.99|59.99|169.99;ZA|South Africa|1|ZAR|129.99|1149.99|3199.99;AL|Albania|2|USD|4.19|35.99|109.99;AM|Armenia|2|USD|3.49|29.99|89.99;AR|Argentina|2|ARS|5700|48800|147000;BA|Bosnia & Herzegovina|2|USD|3.49|29.99|89.99;BW|Botswana|2|USD|3.49|29.99|89.99;BY|Belarus|2|USD|4.19|35.99|109.99;BZ|Belize|2|USD|3.49|29.99|89.99;CL|Chile|2|CLP|4200|36500|109000;DM|Dominica|2|USD|3.49|29.99|89.99;EC|Ecuador|2|USD|3.49|29.99|89.99;FJ|Fiji|2|USD|3.49|29.99|89.99;GA|Gabon|2|EUR|3.29|27.99|84.99;GD|Grenada|2|USD|3.49|29.99|89.99;GE|Georgia|2|GEL|9|89|274;JM|Jamaica|2|USD|3.49|29.99|89.99;KZ|Kazakhstan|2|KZT|1790|15990|46990;MD|Moldova|2|USD|4.19|35.99|109.99;MK|North Macedonia|2|USD|4.09|34.99|104.99;MU|Mauritius|2|USD|3.49|29.99|89.99;MX|Mexico|2|MXN|79|699|2099;MY|Malaysia|2|MYR|15.99|134.99|404.99;PA|Panama|2|USD|3.49|29.99|89.99;RS|Serbia|2|RSD|449|3999|11999;RU|Russia|2|RUB|289|2490|7490;SR|Suriname|2|USD|3.49|29.99|89.99;TH|Thailand|2|THB|125|1100|3275;TM|Turkmenistan|2|USD|3.49|29.99|89.99;TO|Tonga|2|USD|3.49|29.99|89.99;TR|T\u00fcrkiye|2|TRY|214.99|1859.99|5589.99;TT|Trinidad & Tobago|2|USD|3.49|29.99|89.99;UY|Uruguay|2|USD|3.49|29.99|89.99;AO|Angola|3|USD|1.99|16.99|49.99;AZ|Azerbaijan|3|AZN|3.39|28.99|84.99;BD|Bangladesh|3|BDT|290|2500|7200;BF|Burkina Faso|3|EUR|1.89|15.99|46.99;BJ|Benin|3|EUR|1.89|15.99|46.99;BO|Bolivia|3|BOB|22.99|199.99|589.99;BR|Brazil|3|BRL|10.99|96.99|284.99;CD|Congo - Kinshasa|3|USD|1.99|16.99|49.99;CF|Central African Republic|3|EUR|1.89|15.99|46.99;CG|Congo - Brazzaville|3|USD|1.99|16.99|49.99;CI|C\u00f4te d\u2019Ivoire|3|XOF|1500|12400|36500;CM|Cameroon|3|XAF|1500|12500|36900;CO|Colombia|3|COP|7000|59000|174000;CV|Cape Verde|3|USD|1.99|16.99|49.99;DJ|Djibouti|3|USD|1.99|16.99|49.99;DO|Dominican Republic|3|USD|1.99|16.99|49.99;DZ|Algeria|3|DZD|275|2375|7025;EG|Egypt|3|EGP|119.99|1049.99|3049.99;ER|Eritrea|3|USD|1.99|16.99|49.99;ET|Ethiopia|3|ETB|300|2750|8100;FM|Micronesia|3|USD|1.99|16.99|49.99;GH|Ghana|3|GHS|30|240|710;GM|Gambia|3|USD|1.99|16.99|49.99;GN|Guinea|3|USD|1.99|16.99|49.99;GT|Guatemala|3|USD|1.99|16.99|49.99;GW|Guinea-Bissau|3|EUR|1.89|15.99|46.99;HN|Honduras|3|USD|1.99|16.99|49.99;HT|Haiti|3|USD|1.99|16.99|49.99;ID|Indonesia|3|IDR|37000|319000|890000;IN|India|3|INR|220|1900|5500;IQ|Iraq|3|IQD|3000|25650|75500;JO|Jordan|3|JOD|1.4|12.05|35.45;KE|Kenya|3|KES|300|2600|7500;KG|Kyrgyzstan|3|USD|1.99|16.99|49.99;KH|Cambodia|3|USD|1.99|16.99|49.99;KM|Comoros|3|USD|1.99|16.99|49.99;LA|Laos|3|USD|1.99|16.99|49.99;LB|Lebanon|3|USD|1.99|16.99|49.99;LK|Sri Lanka|3|LKR|675|5675|16750;LR|Liberia|3|USD|1.99|16.99|49.99;LY|Libya|3|USD|1.99|16.99|49.99;MA|Morocco|3|MAD|24.99|209.99|619.99;ML|Mali|3|EUR|1.89|15.99|46.99;MM|Myanmar (Burma)|3|MMK|4000|36000|105000;MN|Mongolia|3|MNT|7220|61600|181400;MZ|Mozambique|3|USD|1.99|16.99|49.99;NA|Namibia|3|USD|1.99|16.99|49.99;NE|Niger|3|EUR|1.89|15.99|46.99;NG|Nigeria|3|NGN|2970|25500|74500;NI|Nicaragua|3|USD|1.99|16.99|49.99;NP|Nepal|3|USD|2.29|18.99|54.99;PE|Peru|3|PEN|6.99|58.99|174.99;PG|Papua New Guinea|3|USD|1.99|16.99|49.99;PH|Philippines|3|PHP|145|1200|3600;PK|Pakistan|3|PKR|550|4700|13800;PY|Paraguay|3|PYG|10000|100000|325000;RW|Rwanda|3|USD|1.99|16.99|49.99;SB|Solomon Islands|3|USD|1.99|16.99|49.99;SL|Sierra Leone|3|USD|1.99|16.99|49.99;SN|Senegal|3|XOF|1500|12400|36500;SO|Somalia|3|USD|1.99|16.99|49.99;SV|El Salvador|3|USD|1.99|16.99|49.99;TD|Chad|3|USD|1.99|16.99|49.99;TG|Togo|3|EUR|1.89|15.99|46.99;TJ|Tajikistan|3|USD|1.99|16.99|49.99;TN|Tunisia|3|USD|1.99|16.99|49.99;TZ|Tanzania|3|TZS|6500|56000|165000;UA|Ukraine|3|UAH|109.99|929.99|2699.99;UG|Uganda|3|USD|2.39|19.99|59.99;UZ|Uzbekistan|3|UZS|27390|233800|688000;VE|Venezuela|3|USD|1.99|16.99|49.99;VN|Vietnam|3|VND|52000|441000|1300000;VU|Vanuatu|3|USD|1.99|16.99|49.99;WS|Samoa|3|USD|1.99|16.99|49.99;YE|Yemen|3|USD|1.99|16.99|49.99;ZM|Zambia|3|USD|1.99|16.99|49.99;ZW|Zimbabwe|3|USD|1.99|16.99|49.99";

  var ZONES = {
    "America/Sao_Paulo":"BR","America/Bahia":"BR","America/Fortaleza":"BR",
    "America/Recife":"BR","America/Manaus":"BR","America/Belem":"BR","America/Cuiaba":"BR",
    "America/Campo_Grande":"BR","America/Maceio":"BR","America/Porto_Velho":"BR",
    "America/Boa_Vista":"BR","America/Rio_Branco":"BR","America/Araguaina":"BR",
    "America/Santarem":"BR","America/Noronha":"BR","America/Mexico_City":"MX",
    "America/Monterrey":"MX","America/Tijuana":"MX","America/Cancun":"MX",
    "America/Merida":"MX","America/Chihuahua":"MX","America/Hermosillo":"MX",
    "America/Mazatlan":"MX","America/Matamoros":"MX","America/Santiago":"CL",
    "Pacific/Easter":"CL","America/Bogota":"CO","America/Lima":"PE","America/Guayaquil":"EC",
    "America/Montevideo":"UY","America/Asuncion":"PY","America/Panama":"PA",
    "America/Costa_Rica":"CR","America/Santo_Domingo":"DO","America/Jamaica":"JM",
    "America/Belize":"BZ","America/Paramaribo":"SR","America/Port_of_Spain":"TT",
    "Europe/Warsaw":"PL","Europe/Bucharest":"RO","Europe/Budapest":"HU","Europe/Zagreb":"HR",
    "Europe/Belgrade":"RS","Europe/Sofia":"BG","Europe/Chisinau":"MD","Europe/Skopje":"MK",
    "Europe/Sarajevo":"BA","Europe/Tirane":"AL","Europe/Minsk":"BY","Europe/Moscow":"RU",
    "Europe/Kaliningrad":"RU","Europe/Samara":"RU","Asia/Yekaterinburg":"RU","Asia/Omsk":"RU",
    "Asia/Novosibirsk":"RU","Asia/Krasnoyarsk":"RU","Asia/Irkutsk":"RU","Asia/Yakutsk":"RU",
    "Asia/Vladivostok":"RU","Asia/Magadan":"RU","Asia/Kamchatka":"RU","Europe/Istanbul":"TR",
    "Asia/Istanbul":"TR","Asia/Almaty":"KZ","Asia/Aqtobe":"KZ","Asia/Atyrau":"KZ",
    "Asia/Oral":"KZ","Asia/Qostanay":"KZ","Asia/Aqtau":"KZ","Asia/Baku":"AZ",
    "Asia/Yerevan":"AM","Asia/Tbilisi":"GE","Asia/Ashgabat":"TM","Asia/Ulaanbaatar":"MN",
    "Asia/Bangkok":"TH","Asia/Kuala_Lumpur":"MY","Asia/Kuching":"MY","Asia/Jakarta":"ID",
    "Asia/Pontianak":"ID","Asia/Makassar":"ID","Asia/Jayapura":"ID","Asia/Baghdad":"IQ",
    "Africa/Tripoli":"LY","Africa/Algiers":"DZ","Africa/Johannesburg":"ZA",
    "Africa/Gaborone":"BW","Africa/Windhoek":"NA","Africa/Libreville":"GA",
    "Indian/Mauritius":"MU","Indian/Mahe":"SC","Indian/Maldives":"MV","Pacific/Fiji":"FJ",
    "Pacific/Tongatapu":"TO","Asia/Kolkata":"IN","Asia/Calcutta":"IN","Asia/Manila":"PH",
    "Asia/Karachi":"PK","Asia/Dhaka":"BD","Asia/Kathmandu":"NP","Asia/Colombo":"LK",
    "Asia/Yangon":"MM","Asia/Rangoon":"MM","Asia/Phnom_Penh":"KH","Asia/Vientiane":"LA",
    "Asia/Ho_Chi_Minh":"VN","Asia/Saigon":"VN","Asia/Bishkek":"KG","Asia/Dushanbe":"TJ",
    "Asia/Tashkent":"UZ","Asia/Samarkand":"UZ","Asia/Amman":"JO","Asia/Beirut":"LB",
    "Asia/Aden":"YE","Europe/Kyiv":"UA","Europe/Kiev":"UA","Europe/Uzhgorod":"UA",
    "Europe/Zaporozhye":"UA","Africa/Cairo":"EG","Africa/Lagos":"NG","Africa/Nairobi":"KE",
    "Africa/Accra":"GH","Africa/Casablanca":"MA","Africa/Tunis":"TN",
    "Africa/Dar_es_Salaam":"TZ","Africa/Kampala":"UG","Africa/Kigali":"RW",
    "Africa/Lusaka":"ZM","Africa/Harare":"ZW","Africa/Maputo":"MZ","Africa/Luanda":"AO",
    "Africa/Kinshasa":"CD","Africa/Lubumbashi":"CD","Africa/Brazzaville":"CG",
    "Africa/Douala":"CM","Africa/Abidjan":"CI","Africa/Dakar":"SN","Africa/Bamako":"ML",
    "Africa/Ouagadougou":"BF","Africa/Niamey":"NE","Africa/Porto-Novo":"BJ",
    "Africa/Lome":"TG","Africa/Conakry":"GN","Africa/Bissau":"GW","Africa/Freetown":"SL",
    "Africa/Monrovia":"LR","Africa/Banjul":"GM","Africa/Ndjamena":"TD","Africa/Bangui":"CF",
    "Africa/Mogadishu":"SO","Africa/Addis_Ababa":"ET","Africa/Asmara":"ER","Africa/Djibouti":"DJ",
    "Atlantic/Cape_Verde":"CV","Indian/Comoro":"KM","America/Tegucigalpa":"HN",
    "America/Managua":"NI","America/El_Salvador":"SV","America/Port-au-Prince":"HT",
    "America/La_Paz":"BO","America/Caracas":"VE","Pacific/Port_Moresby":"PG",
    "Pacific/Guadalcanal":"SB","Pacific/Efate":"VU","Pacific/Apia":"WS",
    "Pacific/Pohnpei":"FM","Pacific/Chuuk":"FM","Pacific/Kosrae":"FM"
  };

  // The map above covers the tier-2 and tier-3 markets. Without the tier-1
  // zones below, a timezone it does not know falls through to the browser's
  // language, so someone in London with a phone set to English (India) would be
  // quoted India's price, and someone in Tokyo browsing in English, America's.
  var TIER1_ZONES = {
    "America/New_York":"US","America/Chicago":"US","America/Denver":"US",
    "America/Los_Angeles":"US","America/Phoenix":"US","America/Anchorage":"US",
    "America/Juneau":"US","America/Boise":"US","America/Detroit":"US","America/Adak":"US",
    "America/Indiana/Indianapolis":"US","America/Kentucky/Louisville":"US","Pacific/Honolulu":"US",
    "America/Toronto":"CA","America/Montreal":"CA","America/Vancouver":"CA","America/Edmonton":"CA",
    "America/Winnipeg":"CA","America/Halifax":"CA","America/St_Johns":"CA","America/Regina":"CA",
    "Europe/London":"GB","Europe/Dublin":"IE","Europe/Paris":"FR","Europe/Berlin":"DE",
    "Europe/Madrid":"ES","Atlantic/Canary":"ES","Europe/Rome":"IT","Europe/Amsterdam":"NL",
    "Europe/Brussels":"BE","Europe/Vienna":"AT","Europe/Zurich":"CH","Europe/Stockholm":"SE",
    "Europe/Oslo":"NO","Europe/Copenhagen":"DK","Europe/Helsinki":"FI","Europe/Lisbon":"PT",
    "Atlantic/Madeira":"PT","Atlantic/Azores":"PT","Europe/Athens":"GR","Europe/Prague":"CZ",
    "Europe/Bratislava":"SK","Europe/Ljubljana":"SI","Europe/Tallinn":"EE","Europe/Riga":"LV",
    "Europe/Vilnius":"LT","Europe/Luxembourg":"LU","Europe/Malta":"MT","Asia/Nicosia":"CY",
    "Europe/Nicosia":"CY","Europe/Monaco":"MC","Atlantic/Reykjavik":"IS","Europe/Vaduz":"LI",
    "Europe/San_Marino":"SM","Europe/Vatican":"VA","Europe/Gibraltar":"GI",
    "Asia/Tokyo":"JP","Asia/Seoul":"KR","Asia/Hong_Kong":"HK","Asia/Macau":"MO","Asia/Taipei":"TW",
    "Asia/Singapore":"SG","Asia/Dubai":"AE","Asia/Qatar":"QA","Asia/Riyadh":"SA","Asia/Kuwait":"KW",
    "Asia/Bahrain":"BH","Asia/Muscat":"OM","Asia/Jerusalem":"IL","Asia/Tel_Aviv":"IL",
    "Australia/Sydney":"AU","Australia/Melbourne":"AU","Australia/Brisbane":"AU","Australia/Perth":"AU",
    "Australia/Adelaide":"AU","Australia/Hobart":"AU","Australia/Darwin":"AU","Pacific/Auckland":"NZ",
    "America/Nassau":"BS","Atlantic/Bermuda":"BM","America/Cayman":"KY","America/Aruba":"AW",
    "America/Tortola":"VG","America/Grand_Turk":"TC",
    "America/Antigua":"AG","America/Dominica":"DM","America/Grenada":"GD","America/St_Kitts":"KN",
    "America/St_Lucia":"LC","America/Guatemala":"GT",
    // Smaller zones, and old names browsers still report.
    "America/Buenos_Aires":"AR","America/Catamarca":"AR","America/Cordoba":"AR",
    "America/Jujuy":"AR","America/Mendoza":"AR","Antarctica/Macquarie":"AU",
    "Australia/Broken_Hill":"AU","Australia/Eucla":"AU","Australia/Lindeman":"AU",
    "Australia/Lord_Howe":"AU","America/Eirunepe":"BR","America/Atikokan":"CA",
    "America/Blanc-Sablon":"CA","America/Cambridge_Bay":"CA","America/Coral_Harbour":"CA",
    "America/Creston":"CA","America/Dawson":"CA","America/Dawson_Creek":"CA",
    "America/Fort_Nelson":"CA","America/Glace_Bay":"CA","America/Goose_Bay":"CA",
    "America/Inuvik":"CA","America/Iqaluit":"CA","America/Moncton":"CA",
    "America/Rankin_Inlet":"CA","America/Resolute":"CA","America/Swift_Current":"CA",
    "America/Whitehorse":"CA","America/Coyhaique":"CL","America/Punta_Arenas":"CL",
    "Asia/Famagusta":"CY","Europe/Busingen":"DE","Pacific/Galapagos":"EC",
    "Africa/Asmera":"ER","Africa/Ceuta":"ES","Pacific/Ponape":"FM",
    "Pacific/Truk":"FM","Asia/Qyzylorda":"KZ","Asia/Hovd":"MN",
    "America/Bahia_Banderas":"MX","America/Ciudad_Juarez":"MX","America/Ojinaga":"MX",
    "Asia/Katmandu":"NP","Pacific/Chatham":"NZ","Pacific/Bougainville":"PG",
    "Asia/Anadyr":"RU","Asia/Barnaul":"RU","Asia/Chita":"RU",
    "Asia/Khandyga":"RU","Asia/Novokuznetsk":"RU","Asia/Sakhalin":"RU",
    "Asia/Srednekolymsk":"RU","Asia/Tomsk":"RU","Asia/Ust-Nera":"RU",
    "Europe/Astrakhan":"RU","Europe/Kirov":"RU","Europe/Saratov":"RU",
    "Europe/Ulyanovsk":"RU","Europe/Volgograd":"RU","America/Indiana/Knox":"US",
    "America/Indiana/Marengo":"US","America/Indiana/Petersburg":"US","America/Indiana/Tell_City":"US",
    "America/Indiana/Vevay":"US","America/Indiana/Vincennes":"US","America/Indiana/Winamac":"US",
    "America/Indianapolis":"US","America/Kentucky/Monticello":"US","America/Louisville":"US",
    "America/Menominee":"US","America/Metlakatla":"US","America/Nome":"US",
    "America/North_Dakota/Beulah":"US","America/North_Dakota/Center":"US","America/North_Dakota/New_Salem":"US",
    "America/Sitka":"US","America/Yakutat":"US"
  };
  for (var tz in TIER1_ZONES) {
    if (!ZONES[tz]) ZONES[tz] = TIER1_ZONES[tz];
  }

  var KEY = "bf-country";

  var market = {}, name = {}, sorted = [];
  DATA.split(";").forEach(function (row) {
    var p = row.split("|");
    market[p[0]] = {
      currency: p[3],
      monthly: Number(p[4]),
      yearly: Number(p[5]),
      lifetime: Number(p[6])
    };
    name[p[0]] = p[1];
    sorted.push(p[0]);
  });
  sorted.sort(function (a, b) { return name[a].localeCompare(name[b]); });

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function remember(code) {
    try { localStorage.setItem(KEY, code); } catch (e) {}
  }

  function detect() {
    var s = saved();
    if (s && market[s]) return s;
    try {
      var z = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (z) {
        if (ZONES[z]) return ZONES[z];
        if (z.indexOf("America/Argentina/") === 0) return "AR";
      }
    } catch (e) {}
    try {
      var tags = (navigator.languages && navigator.languages.length)
        ? navigator.languages : [navigator.language];
      for (var i = 0; i < tags.length; i++) {
        var r = null;
        if (window.Intl && Intl.Locale) {
          try { r = new Intl.Locale(tags[i]).region; } catch (e) {}
        }
        if (!r) {
          var m = /[-_]([A-Za-z]{2})(?:[-_]|$)/.exec(tags[i] || "");
          r = m && m[1];
        }
        if (r && market[r.toUpperCase()]) return r.toUpperCase();
      }
    } catch (e) {}
    return "US";
  }

  // Minor units from ICU rather than a hand-kept list, so yen and dinars are
  // both right without this file knowing anything about either.
  function decimals(currency) {
    try {
      return new Intl.NumberFormat("en", { style: "currency", currency: currency })
        .resolvedOptions().maximumFractionDigits;
    } catch (e) {
      return 2;
    }
  }

  function money(amount, currency) {
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: currency,
        // A whole number stays whole: 1,200 yen, not 1,200.00.
        minimumFractionDigits: amount % 1 === 0 ? 0 : undefined
      }).format(amount);
    } catch (e) {
      return currency + " " + amount;
    }
  }

  function put(attr, text) {
    var nodes = document.querySelectorAll("[" + attr + "]");
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = text;
  }

  function render(code) {
    var m = market[code] || market.US;
    var d = decimals(m.currency);
    var perMonth = d === 0
      ? Math.round(m.yearly / 12)
      : Math.round(m.yearly / 12 * Math.pow(10, d)) / Math.pow(10, d);

    put("data-price-monthly", money(m.monthly, m.currency));
    put("data-price-yearly", money(m.yearly, m.currency));
    put("data-price-effective", money(perMonth, m.currency));
    put("data-price-lifetime", money(m.lifetime, m.currency));
    put("data-price-zero", money(0, m.currency));
    put("data-price-country", name[code] || name.US);

    // The saving is worked out from the two prices shown, and rounded down, as
    // the app does - never a hardcoded figure that is wrong in half the world.
    var save = Math.floor((1 - m.yearly / (m.monthly * 12)) * 100);
    var badges = document.querySelectorAll("[data-price-save]");
    for (var i = 0; i < badges.length; i++) {
      badges[i].textContent = "Save " + save + "%";
      badges[i].hidden = !(save >= 1);
    }
  }

  var code = detect();
  render(code);

  // The picker is built here rather than in the markup, so a visitor without
  // JavaScript sees a working page with US prices instead of a dead dropdown.
  var host = document.querySelector("[data-price-picker]");
  if (host) {
    // With the picker in place, the static "Prices shown for ..." sentence
    // would name the country twice; the picker's own label replaces it.
    var label = document.createElement("label");
    label.setAttribute("for", "price-country");
    label.textContent = "Showing prices for";

    var sel = document.createElement("select");
    sel.id = "price-country";
    sorted.forEach(function (c) {
      var o = document.createElement("option");
      o.value = c;
      o.textContent = name[c];
      if (c === code) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener("change", function () {
      code = sel.value;
      remember(code);
      render(code);
    });

    host.appendChild(label);
    host.appendChild(sel);
    host.hidden = false;
    var fixed = document.querySelector("[data-price-static]");
    if (fixed) fixed.hidden = true;
  }
})();
