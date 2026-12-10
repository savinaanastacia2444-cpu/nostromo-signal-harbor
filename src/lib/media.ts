import video from "@/assets/datacenter.mp4.asset.json";
import webm from "@/assets/datacenter.webm.asset.json";
import poster from "@/assets/datacenter.jpg.asset.json";
import detail from "@/assets/server-detail.jpg.asset.json";
import infrastructure from "@/assets/service-it-infrastructure.webp.asset.json";
import network from "@/assets/service-network-solutions.webp.asset.json";
import cybersecurity from "@/assets/service-cybersecurity.webp.asset.json";
import gpu from "@/assets/service-ai-gpu.webp.asset.json";
import dataCenters from "@/assets/service-data-centers.webp.asset.json";
import cloud from "@/assets/service-cloud-virtualization.webp.asset.json";
import support from "@/assets/service-it-support.webp.asset.json";
export const servicePhotos: Record<string, string> = {
  "it-infrastructure": infrastructure.url,
  "network-solutions": network.url,
  cybersecurity: cybersecurity.url,
  "ai-gpu": gpu.url,
  "data-centers": dataCenters.url,
  "cloud-virtualization": cloud.url,
  "it-support": support.url,
};
export const media = {
  video: video.url,
  webm: webm.url,
  poster: poster.url,
  details: [detail.url],
};
