import type { InstagramPost } from "../data/restaurants";

function getInstagramEmbed(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "www.instagram.com" && parsed.hostname !== "instagram.com") return null;
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 2 || !["p", "reel", "tv"].includes(parts[0]) || !/^[A-Za-z0-9_-]+$/.test(parts[1])) return null;
    return "https://www.instagram.com/" + parts[0] + "/" + parts[1] + "/embed";
  } catch { return null; }
}

export default function InstagramPosts({ name, profileUrl, posts = [] }: { name: string; profileUrl?: string; posts?: InstagramPost[] }) {
  const validPosts = posts.map((post) => ({ ...post, embedUrl: getInstagramEmbed(post.url) })).filter((post) => post.embedUrl);
  return (
    <section className="restaurant-ig-section">
      <div className="restaurant-ig-heading">
        <div><span className="section-label">INSTAGRAM / FROM THE STORE</span><h3>Latest from <em>{name}.</em></h3><p>店舗の公式アカウントから公開されている投稿を表示しています。表示されない場合はInstagram側の公開設定・閲覧環境をご確認ください。</p></div>
        {profileUrl && <a href={profileUrl} target="_blank" rel="noreferrer">OPEN INSTAGRAM PROFILE ↗</a>}
      </div>
      {validPosts.length > 0 ? <div className="restaurant-ig-grid">
        {validPosts.map((post) => <article className="restaurant-ig-post" key={post.url}><iframe title={name + " Instagram post"} src={post.embedUrl!} loading="lazy" allowTransparency /><a href={post.url} target="_blank" rel="noreferrer">{post.caption || "VIEW POST ON INSTAGRAM"} ↗</a></article>)}
      </div> : <div className="restaurant-ig-empty"><span>POST EMBEDS NOT REGISTERED</span><p>公式プロフィールへのリンクを掲載しています。個別投稿URLを確認できたものから埋め込みを追加します。</p></div>}
    </section>
  );
}
