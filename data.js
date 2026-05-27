const initialQuestions = [
    {
        id: 'q1',
        type: 'single',
        category: 'practice',
        content: '以下哪项是会计核算的基本前提？',
        options: ['货币计量', '历史成本', '权责发生制', '实质重于形式'],
        answer: 0,
        explanation: '会计核算的基本前提包括：会计主体、持续经营、会计分期和货币计量。',
        difficulty: 1,
        masteryLevel: 0
    },
    {
        id: 'q2',
        type: 'single',
        category: 'practice',
        content: '企业应当以什么为基础进行会计确认、计量和报告？',
        options: ['收付实现制', '权责发生制', '现金制', '实收实付制'],
        answer: 1,
        explanation: '企业应当以权责发生制为基础进行会计确认、计量和报告。',
        difficulty: 1,
        masteryLevel: 0
    },
    {
        id: 'q3',
        type: 'multiple',
        category: 'practice',
        content: '下列各项中，属于会计信息质量要求的有哪些？',
        options: ['可靠性', '相关性', '可理解性', '重要性'],
        answer: [0, 1, 2, 3],
        explanation: '会计信息质量要求包括：可靠性、相关性、可理解性、可比性、实质重于形式、重要性、谨慎性和及时性。',
        difficulty: 2,
        masteryLevel: 0
    },
    {
        id: 'q4',
        type: 'judgment',
        category: 'practice',
        content: '企业对可能发生的资产减值损失计提资产减值准备，体现了会计信息质量的谨慎性要求。',
        options: ['正确', '错误'],
        answer: 0,
        explanation: '谨慎性要求企业对交易或者事项进行会计确认、计量和报告时应当保持应有的谨慎，不应高估资产或者收益、低估负债或者费用。',
        difficulty: 1,
        masteryLevel: 0
    },
    {
        id: 'q5',
        type: 'multiple',
        category: 'comprehensive',
        content: '下列各项中，影响企业营业利润的有哪些？',
        options: ['销售费用', '管理费用', '财务费用', '营业外收入'],
        answer: [0, 1, 2],
        explanation: '营业利润=营业收入-营业成本-税金及附加-销售费用-管理费用-研发费用-财务费用-资产减值损失+公允价值变动收益+投资收益+其他收益。营业外收入影响利润总额，不影响营业利润。',
        difficulty: 3,
        masteryLevel: 0
    },
    {
        id: 'q6',
        type: 'judgment',
        category: 'comprehensive',
        content: '企业计提固定资产折旧时，当月增加的固定资产当月不提折旧，当月减少的固定资产当月照提折旧。',
        options: ['正确', '错误'],
        answer: 0,
        explanation: '企业应当按月计提固定资产折旧，当月增加的固定资产，当月不提折旧，下月起计提折旧；当月减少的固定资产，当月仍提折旧，下月起不提折旧。',
        difficulty: 2,
        masteryLevel: 0
    }
];

const initialTerms = [
    {
        id: 't1',
        name: '会计主体',
        definition: '是指会计工作服务的特定对象，是企业会计确认、计量和报告的空间范围。',
        category: '基础概念',
        masteryLevel: 0
    },
    {
        id: 't2',
        name: '持续经营',
        definition: '是指在可以预见的将来，企业将会按当前的规模和状态继续经营下去，不会停业，也不会大规模削减业务。',
        category: '基础概念',
        masteryLevel: 0
    },
    {
        id: 't3',
        name: '会计分期',
        definition: '是指将一个企业持续经营的生产经营活动划分为一个个连续的、长短相同的期间。',
        category: '基础概念',
        masteryLevel: 0
    },
    {
        id: 't4',
        name: '货币计量',
        definition: '是指会计主体在会计确认、计量和报告时以货币计量，反映会计主体的生产经营活动。',
        category: '基础概念',
        masteryLevel: 0
    },
    {
        id: 't5',
        name: '权责发生制',
        definition: '是指以取得收取款项的权利或支付款项的义务为标志来确定本期收入和费用的会计核算基础。',
        category: '核算基础',
        masteryLevel: 0
    },
    {
        id: 't6',
        name: '资产',
        definition: '是指企业过去的交易或者事项形成的、由企业拥有或者控制的、预期会给企业带来经济利益的资源。',
        category: '会计要素',
        masteryLevel: 0
    },
    {
        id: 't7',
        name: '负债',
        definition: '是指企业过去的交易或者事项形成的，预期会导致经济利益流出企业的现时义务。',
        category: '会计要素',
        masteryLevel: 0
    },
    {
        id: 't8',
        name: '所有者权益',
        definition: '是指企业资产扣除负债后，由所有者享有的剩余权益。',
        category: '会计要素',
        masteryLevel: 0
    },
    {
        id: 't9',
        name: '收入',
        definition: '是指企业在日常活动中形成的、会导致所有者权益增加的、与所有者投入资本无关的经济利益的总流入。',
        category: '会计要素',
        masteryLevel: 0
    },
    {
        id: 't10',
        name: '费用',
        definition: '是指企业在日常活动中发生的、会导致所有者权益减少的、与向所有者分配利润无关的经济利益的总流出。',
        category: '会计要素',
        masteryLevel: 0
    }
];
