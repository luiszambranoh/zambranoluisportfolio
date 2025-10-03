import Image from 'next/image'

export default function Experience(
  title: string, 
  description: string,
  imageUrl: string,
  github?: string,
  link?: string
){
  return (
    <div id={`experience-${title}`}>
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <Image src={imageUrl} alt={title}></Image>
      <div id='buttons'>
        {github && (
          <button></button>
        )}
        {link && (
          <button></button>
        )}
      </div>
    </div>
  )
}