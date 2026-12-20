import { cookies } from "next/headers";
import { verify } from "../../lib/auth";
import { getContent } from "../../lib/content";
import { Login, Editor } from "../../components/Admin";
export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};
export const instant = false;
export default async function Admin() {
  const ok = await verify((await cookies()).get("bg_admin")?.value);
  return ok ? (
    <Editor initial={await getContent()} />
  ) : (
    <div className="wrap sec">
      <Login />
    </div>
  );
}
