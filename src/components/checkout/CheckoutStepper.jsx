export default function CheckoutStepper({steps,current}){
 return <ol className="stepper" aria-label="Checkout progress">{steps.map((step,index)=><li key={step} className={index===current?'is-current':''} aria-current={index===current?'step':undefined}><span>{index+1}. {step}</span></li>)}</ol>;
}