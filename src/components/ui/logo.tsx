interface LogoLPPOMProps { 
  className?: string;        
}

const LogoLPPOM: React.FC<LogoLPPOMProps> = ({
  className = "",
}) => {
  return (
    <img
      src="/image/logo-lppom.png"
      alt="Logo LPPOM"
      className={className}
    />
  );
};


export default LogoLPPOM;