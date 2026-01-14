interface Props {
  btnText: string;
}

export default function AnimatedButton({ btnText }: Props) {
  return (
    <>
      <style>{`
                @keyframes shine {
                    0% {
                        background-position: 0% 50%;
                    }
            
                    50% {
                        background-position: 100% 50%;
                    }
            
                    100% {
                        background-position: 0% 50%;
                    }
                }
            
                .button-bg {
  background: conic-gradient(
    from 0deg,
    #818CF8, 
    #4F46E5, 
    #000000,
    #000000,
    #818CF8,
    #4F46E5,
    #000000,
    #818CF8
  );
  background-size: 300% 300%;
  animation: shine 6s linear infinite;
}

            `}</style>
      <div className="button-bg rounded-full p-0.5 hover:scale-105 transition duration-300 active:scale-100">
        <button className="px-8 text-sm py-2.5 text-white rounded-full font-medium bg-gray-800">
          {btnText}
        </button>
      </div>
    </>
  );
}
