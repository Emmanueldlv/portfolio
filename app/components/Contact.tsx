"use client";

import { useState, FormEvent } from "react";
import Reveal from "./Reveal";
import Link from "next/link";
import { toast } from "sonner";

const dialCodes = [
  { flag: "🇦🇫", name: "Afghanistan", iso: "AF", code: "+93" },
  { flag: "🇿🇦", name: "Afrique du Sud", iso: "ZA", code: "+27" },
  { flag: "🇦🇱", name: "Albanie", iso: "AL", code: "+355" },
  { flag: "🇩🇿", name: "Algérie", iso: "DZ", code: "+213" },
  { flag: "🇩🇪", name: "Allemagne", iso: "DE", code: "+49" },
  { flag: "🇦🇩", name: "Andorre", iso: "AD", code: "+376" },
  { flag: "🇦🇴", name: "Angola", iso: "AO", code: "+244" },
  { flag: "🇦🇮", name: "Anguilla", iso: "AI", code: "+1-264" },
  { flag: "🇦🇬", name: "Antigua-et-Barbuda", iso: "AG", code: "+1-268" },
  { flag: "🇸🇦", name: "Arabie saoudite", iso: "SA", code: "+966" },
  { flag: "🇦🇷", name: "Argentine", iso: "AR", code: "+54" },
  { flag: "🇦🇲", name: "Arménie", iso: "AM", code: "+374" },
  { flag: "🇦🇼", name: "Aruba", iso: "AW", code: "+297" },
  { flag: "🇦🇺", name: "Australie", iso: "AU", code: "+61" },
  { flag: "🇦🇹", name: "Autriche", iso: "AT", code: "+43" },
  { flag: "🇦🇿", name: "Azerbaïdjan", iso: "AZ", code: "+994" },
  { flag: "🇧🇸", name: "Bahamas", iso: "BS", code: "+1-242" },
  { flag: "🇧🇭", name: "Bahreïn", iso: "BH", code: "+973" },
  { flag: "🇧🇩", name: "Bangladesh", iso: "BD", code: "+880" },
  { flag: "🇧🇧", name: "Barbade", iso: "BB", code: "+1-246" },
  { flag: "🇧🇪", name: "Belgique", iso: "BE", code: "+32" },
  { flag: "🇧🇿", name: "Belize", iso: "BZ", code: "+501" },
  { flag: "🇧🇯", name: "Bénin", iso: "BJ", code: "+229" },
  { flag: "🇧🇲", name: "Bermudes", iso: "BM", code: "+1-441" },
  { flag: "🇧🇹", name: "Bhoutan", iso: "BT", code: "+975" },
  { flag: "🇧🇾", name: "Biélorussie", iso: "BY", code: "+375" },
  { flag: "🇲🇲", name: "Birmanie (Myanmar)", iso: "MM", code: "+95" },
  { flag: "🇧🇴", name: "Bolivie", iso: "BO", code: "+591" },
  { flag: "🇧🇦", name: "Bosnie-Herzégovine", iso: "BA", code: "+387" },
  { flag: "🇧🇼", name: "Botswana", iso: "BW", code: "+267" },
  { flag: "🇧🇷", name: "Brésil", iso: "BR", code: "+55" },
  { flag: "🇧🇳", name: "Brunei", iso: "BN", code: "+673" },
  { flag: "🇧🇬", name: "Bulgarie", iso: "BG", code: "+359" },
  { flag: "🇧🇫", name: "Burkina Faso", iso: "BF", code: "+226" },
  { flag: "🇧🇮", name: "Burundi", iso: "BI", code: "+257" },
  { flag: "🇰🇭", name: "Cambodge", iso: "KH", code: "+855" },
  { flag: "🇨🇲", name: "Cameroun", iso: "CM", code: "+237" },
  { flag: "🇨🇦", name: "Canada", iso: "CA", code: "+1" },
  { flag: "🇨🇻", name: "Cap-Vert", iso: "CV", code: "+238" },
  { flag: "🇨🇱", name: "Chili", iso: "CL", code: "+56" },
  { flag: "🇨🇳", name: "Chine", iso: "CN", code: "+86" },
  { flag: "🇨🇾", name: "Chypre", iso: "CY", code: "+357" },
  { flag: "🇨🇴", name: "Colombie", iso: "CO", code: "+57" },
  { flag: "🇰🇲", name: "Comores", iso: "KM", code: "+269" },
  { flag: "🇨🇬", name: "Congo-Brazzaville", iso: "CG", code: "+242" },
  { flag: "🇨🇩", name: "Congo-Kinshasa (RDC)", iso: "CD", code: "+243" },
  { flag: "🇰🇵", name: "Corée du Nord", iso: "KP", code: "+850" },
  { flag: "🇰🇷", name: "Corée du Sud", iso: "KR", code: "+82" },
  { flag: "🇨🇷", name: "Costa Rica", iso: "CR", code: "+506" },
  { flag: "🇨🇮", name: "Côte d'Ivoire", iso: "CI", code: "+225" },
  { flag: "🇭🇷", name: "Croatie", iso: "HR", code: "+385" },
  { flag: "🇨🇺", name: "Cuba", iso: "CU", code: "+53" },
  { flag: "🇨🇼", name: "Curaçao", iso: "CW", code: "+599" },
  { flag: "🇩🇰", name: "Danemark", iso: "DK", code: "+45" },
  { flag: "🇩🇯", name: "Djibouti", iso: "DJ", code: "+253" },
  { flag: "🇩🇲", name: "Dominique", iso: "DM", code: "+1-767" },
  { flag: "🇪🇬", name: "Égypte", iso: "EG", code: "+20" },
  { flag: "🇦🇪", name: "Émirats arabes unis", iso: "AE", code: "+971" },
  { flag: "🇪🇨", name: "Équateur", iso: "EC", code: "+593" },
  { flag: "🇪🇷", name: "Érythrée", iso: "ER", code: "+291" },
  { flag: "🇪🇸", name: "Espagne", iso: "ES", code: "+34" },
  { flag: "🇪🇪", name: "Estonie", iso: "EE", code: "+372" },
  { flag: "🇸🇿", name: "Eswatini (Swaziland)", iso: "SZ", code: "+268" },
  { flag: "🇺🇸", name: "États-Unis", iso: "US", code: "+1" },
  { flag: "🇪🇹", name: "Éthiopie", iso: "ET", code: "+251" },
  { flag: "🇫🇯", name: "Fidji", iso: "FJ", code: "+679" },
  { flag: "🇫🇮", name: "Finlande", iso: "FI", code: "+358" },
  { flag: "🇫🇷", name: "France", iso: "FR", code: "+33" },
  { flag: "🇬🇦", name: "Gabon", iso: "GA", code: "+241" },
  { flag: "🇬🇲", name: "Gambie", iso: "GM", code: "+220" },
  { flag: "🇬🇪", name: "Géorgie", iso: "GE", code: "+995" },
  { flag: "🇬🇭", name: "Ghana", iso: "GH", code: "+233" },
  { flag: "🇬🇮", name: "Gibraltar", iso: "GI", code: "+350" },
  { flag: "🇬🇷", name: "Grèce", iso: "GR", code: "+30" },
  { flag: "🇬🇩", name: "Grenade", iso: "GD", code: "+1-473" },
  { flag: "🇬🇱", name: "Groenland", iso: "GL", code: "+299" },
  { flag: "🇬🇵", name: "Guadeloupe", iso: "GP", code: "+590" },
  { flag: "🇬🇺", name: "Guam", iso: "GU", code: "+1-671" },
  { flag: "🇬🇹", name: "Guatemala", iso: "GT", code: "+502" },
  { flag: "🇬🇬", name: "Guernesey", iso: "GG", code: "+44-1481" },
  { flag: "🇬🇳", name: "Guinée", iso: "GN", code: "+224" },
  { flag: "🇬🇼", name: "Guinée-Bissau", iso: "GW", code: "+245" },
  { flag: "🇬🇶", name: "Guinée équatoriale", iso: "GQ", code: "+240" },
  { flag: "🇬🇾", name: "Guyana", iso: "GY", code: "+592" },
  { flag: "🇬🇫", name: "Guyane française", iso: "GF", code: "+590" },
  { flag: "🇭🇹", name: "Haïti", iso: "HT", code: "+509" },
  { flag: "🇭🇳", name: "Honduras", iso: "HN", code: "+504" },
  { flag: "🇭🇰", name: "Hong Kong", iso: "HK", code: "+852" },
  { flag: "🇭🇺", name: "Hongrie", iso: "HU", code: "+36" },
  { flag: "🇮🇲", name: "Île de Man", iso: "IM", code: "+44-1624" },
  { flag: "🇰🇾", name: "Îles Caïmans", iso: "KY", code: "+1-345" },
  { flag: "🇨🇰", name: "Îles Cook", iso: "CK", code: "+682" },
  { flag: "🇫🇴", name: "Îles Féroé", iso: "FO", code: "+298" },
  { flag: "🇲🇵", name: "Îles Mariannes du Nord", iso: "MP", code: "+1-670" },
  { flag: "🇲🇭", name: "Îles Marshall", iso: "MH", code: "+692" },
  { flag: "🇸🇧", name: "Îles Salomon", iso: "SB", code: "+677" },
  { flag: "🇹🇨", name: "Îles Turques-et-Caïques", iso: "TC", code: "+1-649" },
  { flag: "🇻🇬", name: "Îles Vierges britanniques", iso: "VG", code: "+1-284" },
  { flag: "🇻🇮", name: "Îles Vierges des États-Unis", iso: "VI", code: "+1-340" },
  { flag: "🇮🇳", name: "Inde", iso: "IN", code: "+91" },
  { flag: "🇮🇩", name: "Indonésie", iso: "ID", code: "+62" },
  { flag: "🇮🇶", name: "Irak", iso: "IQ", code: "+964" },
  { flag: "🇮🇷", name: "Iran", iso: "IR", code: "+98" },
  { flag: "🇮🇪", name: "Irlande", iso: "IE", code: "+353" },
  { flag: "🇮🇸", name: "Islande", iso: "IS", code: "+354" },
  { flag: "🇮🇱", name: "Israël", iso: "IL", code: "+972" },
  { flag: "🇮🇹", name: "Italie", iso: "IT", code: "+39" },
  { flag: "🇯🇲", name: "Jamaïque", iso: "JM", code: "+1-876" },
  { flag: "🇯🇵", name: "Japon", iso: "JP", code: "+81" },
  { flag: "🇯🇪", name: "Jersey", iso: "JE", code: "+44-1534" },
  { flag: "🇯🇴", name: "Jordanie", iso: "JO", code: "+962" },
  { flag: "🇰🇿", name: "Kazakhstan", iso: "KZ", code: "+7" },
  { flag: "🇰🇪", name: "Kenya", iso: "KE", code: "+254" },
  { flag: "🇰🇬", name: "Kirghizistan", iso: "KG", code: "+996" },
  { flag: "🇰🇮", name: "Kiribati", iso: "KI", code: "+686" },
  { flag: "🇽🇰", name: "Kosovo", iso: "XK", code: "+383" },
  { flag: "🇰🇼", name: "Koweït", iso: "KW", code: "+965" },
  { flag: "🇱🇦", name: "Laos", iso: "LA", code: "+856" },
  { flag: "🇱🇸", name: "Lesotho", iso: "LS", code: "+266" },
  { flag: "🇱🇻", name: "Lettonie", iso: "LV", code: "+371" },
  { flag: "🇱🇧", name: "Liban", iso: "LB", code: "+961" },
  { flag: "🇱🇷", name: "Libéria", iso: "LR", code: "+231" },
  { flag: "🇱🇾", name: "Libye", iso: "LY", code: "+218" },
  { flag: "🇱🇮", name: "Liechtenstein", iso: "LI", code: "+423" },
  { flag: "🇱🇹", name: "Lituanie", iso: "LT", code: "+370" },
  { flag: "🇱🇺", name: "Luxembourg", iso: "LU", code: "+352" },
  { flag: "🇲🇴", name: "Macao", iso: "MO", code: "+853" },
  { flag: "🇲🇰", name: "Macédoine du Nord", iso: "MK", code: "+389" },
  { flag: "🇲🇬", name: "Madagascar", iso: "MG", code: "+261" },
  { flag: "🇲🇾", name: "Malaisie", iso: "MY", code: "+60" },
  { flag: "🇲🇼", name: "Malawi", iso: "MW", code: "+265" },
  { flag: "🇲🇻", name: "Maldives", iso: "MV", code: "+960" },
  { flag: "🇲🇱", name: "Mali", iso: "ML", code: "+223" },
  { flag: "🇲🇹", name: "Malte", iso: "MT", code: "+356" },
  { flag: "🇲🇦", name: "Maroc", iso: "MA", code: "+212" },
  { flag: "🇲🇶", name: "Martinique", iso: "MQ", code: "+596" },
  { flag: "🇲🇺", name: "Maurice", iso: "MU", code: "+230" },
  { flag: "🇲🇷", name: "Mauritanie", iso: "MR", code: "+222" },
  { flag: "🇾🇹", name: "Mayotte", iso: "YT", code: "+262" },
  { flag: "🇲🇽", name: "Mexique", iso: "MX", code: "+52" },
  { flag: "🇫🇲", name: "Micronésie", iso: "FM", code: "+691" },
  { flag: "🇲🇩", name: "Moldavie", iso: "MD", code: "+373" },
  { flag: "🇲🇨", name: "Monaco", iso: "MC", code: "+377" },
  { flag: "🇲🇳", name: "Mongolie", iso: "MN", code: "+976" },
  { flag: "🇲🇪", name: "Monténégro", iso: "ME", code: "+382" },
  { flag: "🇲🇸", name: "Montserrat", iso: "MS", code: "+1-664" },
  { flag: "🇲🇿", name: "Mozambique", iso: "MZ", code: "+258" },
  { flag: "🇳🇦", name: "Namibie", iso: "NA", code: "+264" },
  { flag: "🇳🇷", name: "Nauru", iso: "NR", code: "+674" },
  { flag: "🇳🇵", name: "Népal", iso: "NP", code: "+977" },
  { flag: "🇳🇮", name: "Nicaragua", iso: "NI", code: "+505" },
  { flag: "🇳🇪", name: "Niger", iso: "NE", code: "+227" },
  { flag: "🇳🇬", name: "Nigéria", iso: "NG", code: "+234" },
  { flag: "🇳🇺", name: "Niue", iso: "NU", code: "+683" },
  { flag: "🇳🇴", name: "Norvège", iso: "NO", code: "+47" },
  { flag: "🇳🇨", name: "Nouvelle-Calédonie", iso: "NC", code: "+687" },
  { flag: "🇳🇿", name: "Nouvelle-Zélande", iso: "NZ", code: "+64" },
  { flag: "🇴🇲", name: "Oman", iso: "OM", code: "+968" },
  { flag: "🇺🇬", name: "Ouganda", iso: "UG", code: "+256" },
  { flag: "🇺🇿", name: "Ouzbékistan", iso: "UZ", code: "+998" },
  { flag: "🇵🇰", name: "Pakistan", iso: "PK", code: "+92" },
  { flag: "🇵🇼", name: "Palaos", iso: "PW", code: "+680" },
  { flag: "🇵🇸", name: "Palestine", iso: "PS", code: "+970" },
  { flag: "🇵🇦", name: "Panama", iso: "PA", code: "+507" },
  { flag: "🇵🇬", name: "Papouasie-Nouvelle-Guinée", iso: "PG", code: "+675" },
  { flag: "🇵🇾", name: "Paraguay", iso: "PY", code: "+595" },
  { flag: "🇳🇱", name: "Pays-Bas", iso: "NL", code: "+31" },
  { flag: "🇵🇪", name: "Pérou", iso: "PE", code: "+51" },
  { flag: "🇵🇭", name: "Philippines", iso: "PH", code: "+63" },
  { flag: "🇵🇱", name: "Pologne", iso: "PL", code: "+48" },
  { flag: "🇵🇫", name: "Polynésie française", iso: "PF", code: "+689" },
  { flag: "🇵🇷", name: "Porto Rico", iso: "PR", code: "+1-787" },
  { flag: "🇵🇹", name: "Portugal", iso: "PT", code: "+351" },
  { flag: "🇶🇦", name: "Qatar", iso: "QA", code: "+974" },
  { flag: "🇨🇫", name: "République centrafricaine", iso: "CF", code: "+236" },
  { flag: "🇩🇴", name: "République dominicaine", iso: "DO", code: "+1-809" },
  { flag: "🇨🇿", name: "République tchèque", iso: "CZ", code: "+420" },
  { flag: "🇷🇪", name: "Réunion", iso: "RE", code: "+262" },
  { flag: "🇷🇴", name: "Roumanie", iso: "RO", code: "+40" },
  { flag: "🇬🇧", name: "Royaume-Uni", iso: "GB", code: "+44" },
  { flag: "🇷🇺", name: "Russie", iso: "RU", code: "+7" },
  { flag: "🇷🇼", name: "Rwanda", iso: "RW", code: "+250" },
  { flag: "🇧🇱", name: "Saint-Barthélemy", iso: "BL", code: "+590" },
  { flag: "🇰🇳", name: "Saint-Christophe-et-Niévès", iso: "KN", code: "+1-869" },
  { flag: "🇸🇲", name: "Saint-Marin", iso: "SM", code: "+378" },
  { flag: "🇲🇫", name: "Saint-Martin", iso: "MF", code: "+590" },
  { flag: "🇵🇲", name: "Saint-Pierre-et-Miquelon", iso: "PM", code: "+508" },
  { flag: "🇻🇨", name: "Saint-Vincent-et-les-Grenadines", iso: "VC", code: "+1-784" },
  { flag: "🇸🇭", name: "Sainte-Hélène", iso: "SH", code: "+290" },
  { flag: "🇱🇨", name: "Sainte-Lucie", iso: "LC", code: "+1-758" },
  { flag: "🇸🇻", name: "El Salvador", iso: "SV", code: "+503" },
  { flag: "🇼🇸", name: "Samoa", iso: "WS", code: "+685" },
  { flag: "🇦🇸", name: "Samoa américaines", iso: "AS", code: "+1-684" },
  { flag: "🇸🇹", name: "Sao Tomé-et-Principe", iso: "ST", code: "+239" },
  { flag: "🇸🇳", name: "Sénégal", iso: "SN", code: "+221" },
  { flag: "🇷🇸", name: "Serbie", iso: "RS", code: "+381" },
  { flag: "🇸🇨", name: "Seychelles", iso: "SC", code: "+248" },
  { flag: "🇸🇱", name: "Sierra Leone", iso: "SL", code: "+232" },
  { flag: "🇸🇬", name: "Singapour", iso: "SG", code: "+65" },
  { flag: "🇸🇽", name: "Saint-Martin (partie néerlandaise)", iso: "SX", code: "+1-721" },
  { flag: "🇸🇰", name: "Slovaquie", iso: "SK", code: "+421" },
  { flag: "🇸🇮", name: "Slovénie", iso: "SI", code: "+386" },
  { flag: "🇸🇴", name: "Somalie", iso: "SO", code: "+252" },
  { flag: "🇸🇩", name: "Soudan", iso: "SD", code: "+249" },
  { flag: "🇸🇸", name: "Soudan du Sud", iso: "SS", code: "+211" },
  { flag: "🇱🇰", name: "Sri Lanka", iso: "LK", code: "+94" },
  { flag: "🇸🇪", name: "Suède", iso: "SE", code: "+46" },
  { flag: "🇨🇭", name: "Suisse", iso: "CH", code: "+41" },
  { flag: "🇸🇷", name: "Suriname", iso: "SR", code: "+597" },
  { flag: "🇸🇾", name: "Syrie", iso: "SY", code: "+963" },
  { flag: "🇹🇯", name: "Tadjikistan", iso: "TJ", code: "+992" },
  { flag: "🇹🇼", name: "Taïwan", iso: "TW", code: "+886" },
  { flag: "🇹🇿", name: "Tanzanie", iso: "TZ", code: "+255" },
  { flag: "🇹🇩", name: "Tchad", iso: "TD", code: "+235" },
  { flag: "🇹🇭", name: "Thaïlande", iso: "TH", code: "+66" },
  { flag: "🇹🇱", name: "Timor oriental", iso: "TL", code: "+670" },
  { flag: "🇹🇬", name: "Togo", iso: "TG", code: "+228" },
  { flag: "🇹🇴", name: "Tonga", iso: "TO", code: "+676" },
  { flag: "🇹🇹", name: "Trinité-et-Tobago", iso: "TT", code: "+1-868" },
  { flag: "🇹🇳", name: "Tunisie", iso: "TN", code: "+216" },
  { flag: "🇹🇲", name: "Turkménistan", iso: "TM", code: "+993" },
  { flag: "🇹🇷", name: "Turquie", iso: "TR", code: "+90" },
  { flag: "🇹🇻", name: "Tuvalu", iso: "TV", code: "+688" },
  { flag: "🇺🇦", name: "Ukraine", iso: "UA", code: "+380" },
  { flag: "🇺🇾", name: "Uruguay", iso: "UY", code: "+598" },
  { flag: "🇺🇿", name: "Ouzbékistan", iso: "UZ", code: "+998" },
  { flag: "🇻🇺", name: "Vanuatu", iso: "VU", code: "+678" },
  { flag: "🇻🇦", name: "Vatican", iso: "VA", code: "+379" },
  { flag: "🇻🇪", name: "Venezuela", iso: "VE", code: "+58" },
  { flag: "🇻🇳", name: "Viêt Nam", iso: "VN", code: "+84" },
  { flag: "🇼🇫", name: "Wallis-et-Futuna", iso: "WF", code: "+681" },
  { flag: "🇾🇪", name: "Yémen", iso: "YE", code: "+967" },
  { flag: "🇿🇲", name: "Zambie", iso: "ZM", code: "+260" },
  { flag: "🇿🇼", name: "Zimbabwe", iso: "ZW", code: "+263" }
];

const goals = [
  "Lancement d'un produit IA",
  "Optimisation de conversion / UX",
  "Conseil stratégique & Développement",
  "Dimensionnement d'infrastructure Fullstack",
  "Partenariat stratégique",
  "Autre challenge passionnant",
];

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const rawPayload = Object.fromEntries(formData.entries());

    const payload = {
      ...rawPayload,
      fullPhone: `${rawPayload.dialCode || ""} ${rawPayload.phone || ""}`.trim(),
    };

    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(
          data?.message || "Une erreur est survenue lors de l'envoi."
        );
      }

      toast.success("Demande envoyée avec succès ! Réponse sous 24h.");
      form.reset();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Erreur de connexion au serveur."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Reveal
      as="section"
      className="py-16 md:py-24 lg:py-section-gap px-margin-mobile md:px-gutter bg-surface relative overflow-hidden"
      id="contact"
    >
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 w-full text-left">
        {/* Colonne d'informations */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-8 min-w-0">
          <div className="space-y-4">
            <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-primary">
              COLLABORONS ENSEMBLE
            </p>
            <h2 className="reveal-title font-serif text-3xl sm:text-4xl md:text-5xl text-on-surface font-normal leading-tight [&_em]:italic [&_em]:text-primary">
              Bâtissons votre <em>prochain produit</em>.
            </h2>
          </div>
          <p className="reveal-text text-text-secondary font-sans text-sm md:text-base font-light leading-relaxed max-w-md">
            Afin de garantir un niveau d&apos;engagement maximal, je
            n&apos;accompagne que 2 nouveaux projets par trimestre. Discutons de
            votre feuille de route stratégique.
          </p>

          <div className="reveal-action space-y-6 pt-4 border-t border-border-subtle/80 max-w-sm">
            <Link
              className="flex items-center gap-5 group cursor-pointer"
              href="mailto:emmanuellebouma8@gmail.com"
            >
              <div className="w-11 h-11 shrink-0 rounded border border-border-subtle flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
                <span className="material-symbols-outlined text-sm pointer-events-none">
                  mail
                </span>
              </div>
              <div className="pointer-events-none min-w-0">
                <p className="font-sans text-[8px] font-bold text-text-secondary tracking-wider uppercase">
                  EMAIL PROFESSIONNEL
                </p>
                <p className="font-sans text-sm font-semibold text-on-surface group-hover:text-primary transition-colors break-all">
                  emmanuellebouma8@gmail.com
                </p>
              </div>
            </Link>

            <Link
              className="flex items-center gap-5 group"
              href="https://wa.me/24166987370"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-11 h-11 shrink-0 rounded border border-border-subtle flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white group-hover:border-[#25D366] transition-all duration-300">
                <span className="material-symbols-outlined text-sm">chat</span>
              </div>
              <div className="min-w-0">
                <p className="font-sans text-[8px] font-bold text-text-secondary tracking-wider uppercase">
                  WHATSAPP PRIORITAIRE
                </p>
                <p className="font-sans text-sm font-semibold text-on-surface group-hover:text-[#25D366] transition-colors">
                  +241 66 98 73 70
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Formulaire de contact */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 md:p-14 rounded-lg border border-border-subtle shadow-sm min-w-0 reveal-item delay-200">
          <form className="space-y-8 md:space-y-10" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="font-sans text-[9px] font-bold uppercase tracking-widest text-text-secondary"
                >
                  Votre Nom ou Entreprise
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  type="text"
                  placeholder="Ex: SpaceX"
                  className="w-full bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 text-sm transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="font-sans text-[9px] font-bold uppercase tracking-widest text-text-secondary"
                >
                  Email de contact
                </label>
                <input
                  id="contact-email"
                  name="email"
                  required
                  type="email"
                  placeholder="john@company.com"
                  className="w-full bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-phone"
                className="font-sans text-[9px] font-bold uppercase tracking-widest text-text-secondary"
              >
                Numéro de téléphone
              </label>
              <div className="flex items-end gap-3">
                <div className="relative shrink-0">
                  <select
                    id="contact-dial"
                    name="dialCode"
                    aria-label="Indicatif pays"
                    defaultValue="+241"
                    className="bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 pr-7 text-sm transition-all outline-none appearance-none cursor-pointer"
                  >
                    {dialCodes.map((d, i) => (
                      <option key={`${d.code}-${i}`} value={d.code}>
                        {d.flag} {d.code}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pointer-events-none text-text-secondary">
                    <span className="material-symbols-outlined text-lg">
                      expand_more
                    </span>
                  </div>
                </div>
                <input
                  id="contact-phone"
                  name="phone"
                  required
                  type="tel"
                  placeholder="07 00 00 00 00"
                  className="flex-1 min-w-0 w-full bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-description"
                className="font-sans text-[9px] font-bold uppercase tracking-widest text-text-secondary"
              >
                Description du projet &amp; impact attendu
              </label>
              <textarea
                id="contact-description"
                name="description"
                required
                rows={4}
                placeholder="Expliquez brièvement comment je peux vous aider à atteindre vos objectifs..."
                className="w-full bg-transparent border-b border-border-subtle focus:border-primary rounded-none py-3 text-sm transition-all outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-on-surface text-background py-5 rounded text-xs font-bold uppercase tracking-wider hover:bg-primary hover:text-white transition-all shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Envoi en cours..." : "Envoyer la demande d'audit"}
            </button>
          </form>

          <p className="mt-8 text-center text-text-secondary font-sans text-[9px] font-semibold tracking-wide uppercase">
            RÉPONSE GARANTIE SOUS 24 HEURES · DÉBUT IMMÉDIAT EN CAS D&apos;ACCORD
          </p>
        </div>
      </div>
    </Reveal>
  );
}