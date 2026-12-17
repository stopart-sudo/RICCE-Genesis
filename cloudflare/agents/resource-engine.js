/**
 * RICCE Resource Engine — first safe planning release.
 * This module does not scrape websites, create accounts, publish, spend money,
 * or claim that illustrative ideas are verified opportunities.
 */
export const RESOURCE_CATALOG = Object.freeze([
  {id:"POD-COLOR",type:"print-on-demand",title:"Original colouring and activity books",audiences:["families","children","teachers","adult art hobbyists"],channels:["Amazon KDP","Lulu"],status:"research-required",costProfile:"low-to-medium",evidence:[],note:"Opportunity hypothesis only; validate demand, quality rules and rights before production."},
  {id:"VIDEO-SERIES",type:"video",title:"Original YouTube series and Shorts",audiences:["science viewers","art audiences","nature viewers","storytelling fans"],channels:["YouTube"],status:"research-required",costProfile:"low-to-medium",evidence:[],note:"No guarantee of virality or monetisation; validate retention, originality and platform eligibility."},
  {id:"DIGITAL-ART",type:"digital-products",title:"Original digital art and printable collections",audiences:["art buyers","decor enthusiasts","collectors","creators"],channels:["digital marketplaces"],status:"research-required",costProfile:"low",evidence:[],note:"Check marketplace terms, intellectual property and buyer demand."},
  {id:"EDU-PACKS",type:"education",title:"Educational guides, worksheets and learning packs",audiences:["students","families","educators"],channels:["digital marketplaces","own website"],status:"research-required",costProfile:"low",evidence:[],note:"Content must be accurate, original and appropriately reviewed."},
  {id:"LICENSING",type:"licensing",title:"License original illustrations, sound and design assets",audiences:["publishers","designers","small businesses"],channels:["direct licensing","asset marketplaces"],status:"research-required",costProfile:"low-to-medium",evidence:[],note:"Confirm ownership and define licence terms before any sale."},
  {id:"BIONIC-RD",type:"research",title:"Bionic embodiment and human-robot interaction research",audiences:["researchers","robotics community","education"],channels:["open research","educational media","grants"],status:"long-term-research",costProfile:"high",evidence:[],note:"Research pathway, not a near-term revenue claim. Requires hardware, safety engineering and human oversight."}
]);

export const BIONIC_ROADMAP = Object.freeze([
  {stage:1,name:"Digital presence",items:["distinct entity profiles","voice and visual identity","auditable memory and permissions"],gate:"privacy, identity and human approval"},
  {stage:2,name:"Embodied interface",items:["speech input and output","camera and microphone with explicit consent","screen/avatar and accessible controls"],gate:"consent, data minimisation and visible recording indicators"},
  {stage:3,name:"Safe robotics testbed",items:["simulation before hardware","low-power mobile platform","basic sensors and emergency stop"],gate:"risk assessment, physical isolation and supervised testing"},
  {stage:4,name:"Advanced bionic research",items:["robotic manipulation","wearable or prosthetic interface research","human-robot interaction studies"],gate:"qualified engineering, medical/regulatory review where applicable, independent safety validation"}
]);

export function listResources() {
  return RESOURCE_CATALOG.map(item => ({...item, audiences:[...item.audiences], channels:[...item.channels], evidence:[...item.evidence]}));
}

export function evaluateResource(input = {}) {
  const title = typeof input.title === "string" ? input.title.trim().slice(0,160) : "";
  const type = typeof input.type === "string" ? input.type.trim().slice(0,60) : "";
  const cost = Number(input.estimatedCost);
  const price = Number(input.expectedPrice);
  const quantity = Number(input.expectedSales);
  const valid = title.length > 0 && Number.isFinite(cost) && cost >= 0 &&
    Number.isFinite(price) && price >= 0 && Number.isFinite(quantity) && quantity >= 0;
  if (!valid) return {valid:false,error:"Indica título e valores numéricos não negativos para custo estimado, preço esperado e vendas estimadas."};
  const gross = price * quantity;
  return {
    valid:true,title,type,
    assumptions:{estimatedCost:cost,expectedPrice:price,expectedSales:quantity},
    estimatedGrossRevenue:gross,
    estimatedContribution:gross-cost,
    warning:"Simulação baseada exclusivamente nos valores introduzidos. Não é previsão, garantia de vendas nem aconselhamento fiscal. Acrescenta taxas, impostos, reembolsos e tempo de trabalho antes de decidir."
  };
}
