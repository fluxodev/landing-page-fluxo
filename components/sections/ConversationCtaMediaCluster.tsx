import LogoFragmentFrame from "@/components/ui/LogoFragmentFrame";
import { conversationCtaPhotos, type ConversationCtaPhoto } from "./conversation-cta-media";

const sizes = "(max-width: 600px) 46vw, (max-width: 1100px) 32vw, 26vw";
/** The four photographic pieces of the symbol, each placed in its own slot around the message.
 *  Pure server markup: layout, parallax and reveal are CSS (see styles/conversation-cta.css).
 */
export default function ConversationCtaMediaCluster({ photos = conversationCtaPhotos }: { photos?: readonly ConversationCtaPhoto[] }) {
  return <div className="flow-conversation__cluster" aria-hidden="true">
    {photos.map(photo => <div key={photo.fragment} className={`flow-conversation__slot flow-conversation__slot--${photo.fragment}`}>
      <LogoFragmentFrame fragment={photo.fragment} src={photo.src} alt={photo.alt} sizes={sizes} objectPosition={photo.objectPosition} />
    </div>)}
  </div>;
}
