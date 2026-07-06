import styles from "@/styles/Home.module.css";
import Image from "next/image";
import { useRouter } from "next/router";
import Image from "next/image";
import UserLayout from "@/layout/UserLayout/layout";

export default function Home() {
  const router = useRouter();
  return (
    <UserLayout>
      <div className={styles.container}>
        <div className={styles.mainContainer}>
          <div className={styles.mainContainer_left}>
            <p>Connect with Friends without Exaggeration</p>
            <p>A true social media platform with stories and no bluffs!</p>

            <div onClick={() => {
              router.push("/login")
            }} className={styles.buttonJoin}>
              <p>Join Now</p>
            </div>

          </div>
          <div className={styles.mainContainer_right}>
            <Image
              src="/images/home_connection.png"
              alt="People connecting on a social network"
              width={350}
              height={350}
              priority
            />
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
