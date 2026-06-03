import { createAgent, type AgentRouteHandler } from '@flue/runtime';

export const route: AgentRouteHandler = async (_c, next) => next();

export default createAgent(() => ({
  model: 'minimax/MiniMax-M2.7',
  instructions: 'Tell a funny "hello world" engineering joke.',
}));
