import personalities from '@/data/personalities.js'

export function calculateResult(answers) {

  /*
    人格分数
  */

  const scoreMap = {

    OKAY:0,
    MEOW:0,
    ZZZZ:0,
    GGBOND:0,
    FOGO:0,
    AFK:0,
    SAVE:0,
    SUNNY:0,
    KFC:0,
    PKUP:0

  }

  /*
    FOGO隐藏人格判定
  */

  let fogoCount = 0

  let hasLostTakeout = false

  /*
    遍历所有答案
  */

  answers.forEach(answer => {

    /*
      兼容：
      type:'AFK'
      或
      type:['AFK','MEOW']
    */

    const types = Array.isArray(answer.type)
      ? answer.type
      : [answer.type]

    types.forEach(type => {

      /*
        人格加分
      */

      if(scoreMap[type] !== undefined){

        scoreMap[type]++

      }

      /*
        FOGO计数
      */

      if(type === 'FOGO'){

        fogoCount++

      }

    })

    /*
      外卖被偷特殊判定
    */

    if(

      answer.text &&

      (

        answer.text.includes('被偷过')

        ||

        answer.text.includes('差点被偷')

      )

    ){

      hasLostTakeout = true

    }

  })

  /*
    隐藏人格 FOGO
  */

  if(fogoCount >= 3 && hasLostTakeout){

    return {

      ...personalities.FOGO,

      code:'FOGO',

      scoreMap

    }

  }

  /*
    找最高分人格
  */

  let maxType = 'OKAY'

  let maxScore = 0

  Object.keys(scoreMap).forEach(type => {

    /*
      FOGO不参与普通结算
    */

    if(type === 'FOGO') return

    if(scoreMap[type] > maxScore){

      maxScore = scoreMap[type]

      maxType = type

    }

  })

  console.log('人格分数：',scoreMap)

  /*
    返回人格 + 分数
  */

  return {

    ...personalities[maxType],

    code:maxType,

    scoreMap

  }

}