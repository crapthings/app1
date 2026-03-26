import { approveProposalProcedure } from '@/lib/orpc/routers/context/approve-proposal'
import { getApprovedContextProcedure } from '@/lib/orpc/routers/context/get-approved-context'

export const contextRouter = {
  getApprovedContext: getApprovedContextProcedure,
  approveProposal: approveProposalProcedure
}
