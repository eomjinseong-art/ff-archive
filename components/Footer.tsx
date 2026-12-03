import { CoupangBanner } from "@/components/CoupangBanner";
import Link from "next/link";
import { NetworkStrip } from "@/components/NetworkStrip";
import { YoutubeTrafficLight } from "@/components/YoutubeTrafficLight";
import { AUTOPIX_LABEL, FAN_SITE_DISCLAIMER, autopixUrl } from "@/lib/site";

const OFFICIAL_CHANNEL = "https://www.youtube.com/channel/UCJCx8aQrdx_ueXPmxTD2odQ";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line">
      <CoupangBanner />
      <NetworkStrip medium="footer" />
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm leading-6 text-muted">
        <h2 className="font-serif text-xs tracking-[0.22em] text-gold">
          비공식 팬사이트
        </h2>
        <div className="mt-3 max-w-3xl space-y-3">
          <p>{FAN_SITE_DISCLAIMER}</p>
          <p>
            본문은 바깥 자료를 참고한 재서술입니다. 출처는 각 페이지 하단에
            있습니다. 포스터와 영화 스틸은 쓰지 않습니다. 차량·인물 사진은
            위키미디어 공용의 자유 이용 라이선스만 쓰며, 각 사진 아래에 저작자와
            라이선스를 적습니다.{" "}
            <Link
              href="/credits"
              className="underline decoration-line underline-offset-4 hover:text-gold"
            >
              사진 출처
            </Link>
          </p>
          <p>권리자의 요청이 있으면 해당 내용을 삭제하거나 고칩니다.</p>
        </div>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
          <a
            href={OFFICIAL_CHANNEL}
            className="underline decoration-line underline-offset-4 hover:text-gold"
            target="_blank"
            rel="noopener noreferrer"
          >
            공식 채널 · YouTube The Fast Saga
          </a>
          <a
            href="https://gun-archive.vercel.app/?utm_source=ff-archive&utm_medium=footer&utm_campaign=archive-network"
            className="underline decoration-line underline-offset-4 hover:text-gold"
          >
            영화 속 권총 · 건 아카이브
          </a>
          <a
            href={autopixUrl("footer")}
            className="underline decoration-line underline-offset-4 hover:text-gold"
          >
            자동차 용품 · {AUTOPIX_LABEL}
          </a>
          <Link
            href="/credits"
            className="underline decoration-line underline-offset-4 hover:text-gold"
          >
            사진 출처
          </Link>
        </p>
        <YoutubeTrafficLight />
      </div>
    </footer>
  );
}
