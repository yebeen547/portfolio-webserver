import Image from 'next/image'

export default function Home() {
  return (
    <section className="home">
      <Image
        src="/profile.jpg"
        alt="Profile"
        width={200}
        height={200}
        className="profile-img"
      />
      <h2>안녕하세요!</h2>
      <p>예빈이의 포트폴리오 페이지에 오신 것을 환영합니다! (-ㅅ-)~~</p>
    </section>
  )
}
