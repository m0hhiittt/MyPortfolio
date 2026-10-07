// All images are imported here once, so components only need the key name.
// (Vite turns each import into a URL, e.g. logos.net -> "/assets/net-abc123.png")

import profile from '../assets/profile.webp'

import net from '../assets/logos/net.png'
import react from '../assets/logos/react.png'
import azure from '../assets/logos/azure.png'
import docker from '../assets/logos/docker.png'
import tf from '../assets/logos/tf.png'
import ado from '../assets/logos/ado.png'
import gh from '../assets/logos/gh.png'
import sql from '../assets/logos/sql.png'
import kv from '../assets/logos/kv.png'
import agw from '../assets/logos/agw.png'
import acr from '../assets/logos/acr.png'
import aca from '../assets/logos/aca.png'
import nginx from '../assets/logos/nginx.png'
import linux from '../assets/logos/linux.png'
import git from '../assets/logos/git.png'
import vsc from '../assets/logos/vsc.png'
import swagger from '../assets/logos/swagger.png'

import transcribe from '../assets/screens/transcribe.png'
import login from '../assets/screens/login.jpg'
import register from '../assets/screens/register.jpg'
import patient from '../assets/screens/patient.jpg'
import doc_dash from '../assets/screens/doc_dash.jpg'
import doc_appt from '../assets/screens/doc_appt.jpg'
import rx from '../assets/screens/rx.jpg'
import adm_dash from '../assets/screens/adm_dash.jpg'
import adm_doctors from '../assets/screens/adm_doctors.jpg'
import adm_appt from '../assets/screens/adm_appt.jpg'
import adm_dept from '../assets/screens/adm_dept.jpg'

export { profile, transcribe }

export const logos = { net, react, azure, docker, tf, ado, gh, sql, kv, agw, acr, aca, nginx, linux, git, vsc, swagger }
export type LogoKey = keyof typeof logos

export const screens = { login, register, patient, doc_dash, doc_appt, rx, adm_dash, adm_doctors, adm_appt, adm_dept }
export type ScreenKey = keyof typeof screens
