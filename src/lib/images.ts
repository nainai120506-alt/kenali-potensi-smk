import type { JurusanId } from "./jurusan";
import tkj from "@/assets/tkj.jpg.asset.json";
import rpl from "@/assets/rpl.jpg.asset.json";
import dkv from "@/assets/dkv.jpg.asset.json";
import tkr from "@/assets/tkr.jpg.asset.json";
import tbsm from "@/assets/tbsm.jpg.asset.json";
import tl from "@/assets/tl.jpg.asset.json";
import tp from "@/assets/tp.jpg.asset.json";
import akl from "@/assets/akl.jpg.asset.json";
import mplb from "@/assets/mplb.jpg.asset.json";
import bdp from "@/assets/bdp.jpg.asset.json";
import kul from "@/assets/kul.jpg.asset.json";
import php from "@/assets/php.jpg.asset.json";
import kep from "@/assets/kep.jpg.asset.json";
import tbs from "@/assets/tbs.jpg.asset.json";

export const FOTO: Partial<Record<JurusanId, string>> = {
  tkj: tkj.url,
  rpl: rpl.url,
  dkv: dkv.url,
  tkr: tkr.url,
  tbsm: tbsm.url,
  tl: tl.url,
  tp: tp.url,
  akl: akl.url,
  mplb: mplb.url,
  bdp: bdp.url,
  kul: kul.url,
  php: php.url,
  kep: kep.url,
  tbs: tbs.url,
};
