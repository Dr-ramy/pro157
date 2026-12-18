import type { ButtonItem } from "@/components/content/mainitems/types";

export const lessonFive = {
  items: <ButtonItem[]>
[
    //عشان تضيف فيديو من اليوتيوب خد الرابط من embed
    { type: "button", id: "5vid0", text: "الأهداف", icon: "intro", time: "" },
    { type: "button", id: "5act1", text: " الاختبار القبلي ", icon: "activity" },
    { type: "button", id: "5act2", text: " نشاط ", icon: "activity" },            
    { type: "button", id: "5vid1", text: "  مفهوم التعزيز   ", icon: "video" },
    { type: "button", id: "5vid2", text: "  أنواع التعزيز   ", icon: "video" },
    { type: "button", id: "5vid3", text: " ضوابط  للتعزيز  ", icon: "video" },
    { type: "button", id: "5act3", text: " تقويم", icon: "activity" },
],

  videoMap: 
  {
    "5vid0": "/videos/vid5/vid0.mp4",
    "5vid1": "/videos/vid5/vid1.mp4",
    "5vid2": "/videos/vid5/vid2.mp4",
    "5vid3": "/videos/vid5/vid3.mp4",
    "5vid4": "/videos/vid5/vid4.mp4",
    "5vid5": "/videos/vid5/vid5.mp4",
    "5vid6": "/videos/vid5/vid6.mp4",
    "5vid7": "/videos/vid5/vid7.mp4",
    "5vid8": "/videos/vid5/vid8.mp4",
  },

  formLinks: 
  {
    "5act1":   " https://forms.gle/Dn7wi4bxv5Zw8pNN8  ",
    "5act2":   " https://forms.gle/Uc5cJjRKra2xSTGF8  ",
    "5act3":   " https://forms.gle/QvQm2tW9Gt8LNPav9  ",
    "5act4":   "   ",
    "5act5":   "   ",
    "5act6":   "  ",
    "5act7":   "  ",
    "5act8":   "  ",
    "5act9":   "  ",
    "5act10":  "  ",
    "5act11":  "  ",
    "5act12":  "  ",
  },
}