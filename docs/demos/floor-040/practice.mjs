// F040 co-creation | AI assisted
// Keep arena times independent of older adventure saves.
const key='aincrad.f040.training.1';
export function battleRecord(){
  let best=null,extra=false,lastAttack=null;
  try{
    const saved=localStorage.getItem(key+'.la');
    if(['player','ally'].includes(saved))lastAttack=saved;
    const seconds=Number(localStorage.getItem(key));
    if(Number.isFinite(seconds)&&seconds>0)best=seconds;
  }catch{}
  return {
    get crystals(){return extra?3:2},
    reserveCrystal(enabled){extra=!!enabled},
    get best(){return best},
    get lastAttack(){return lastAttack},
    get reward(){return lastAttack?'斷鎖者':''},
    clearTime(t,owner){
      if(['player','ally'].includes(owner)){
        lastAttack=owner;
        try{localStorage.setItem(key+'.la',owner)}catch{}
      }
      if(!Number.isFinite(t)||t<=0||(best!==null&&t>=best))return false;
      best=t;
      try{localStorage.setItem(key,String(best))}catch{}
      return true;
    }
  };
}

export const worldKey='aincrad.f040.world.v1';
export const stages=['key','tower','guard','cleared'];
export function progress(storage){
  let saved={};
  try{storage??=globalThis.localStorage;saved=JSON.parse(storage.getItem(worldKey))||{}}catch{}
  const flags={};
  for(const stage of stages){if(saved[stage]!==true)break;flags[stage]=true}
  return {
    flags,
    get goal(){
      return ['到監獄遺跡拉下囚室拉桿','將銅鑰匙帶到迷宮塔','擊破火炬廊後的獄吏長','挑戰典獄長','上層通道已開放'][Object.keys(flags).length];
    },
    advance(stage){
      if(stages[Object.keys(flags).length]!==stage)return false;
      flags[stage]=true;
      try{storage.setItem(worldKey,JSON.stringify(flags))}catch{}
      return true;
    },
    reset(){
      try{storage.removeItem(worldKey)}catch{}
      for(const stage of stages)delete flags[stage];
    }
  };
}
